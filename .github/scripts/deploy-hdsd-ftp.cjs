'use strict';
/**
 * Upload trang HDSD (thư mục soạn) lên thư mục hdsd của site qua FTP — không qua build web root.
 * Chỉ upload / ghi đè; không xoá file trên server. Mật khẩu chỉ nằm trong file netrc tạm, không in ra log.
 *
 * Env: FTP_HOST · FTP_USER · FTP_PASSWORD · FTP_REMOTE_PATH (thư mục site, vd public_html/site) hoặc HDSD_REMOTE_PATH (đủ đường dẫn hdsd)
 *      FTP_PORT (21) · FTP_PROTOCOL (ftps | ftp | ftps-implicit) · FTP_REJECT_UNAUTHORIZED (false = bỏ kiểm chứng chỉ)
 *      HDSD_SRC (docs/hdsd/web-m) · HDSD_DRY_RUN=1 chỉ liệt kê
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const env = (k, d = '') => String(process.env[k] ?? d).trim();
const fail = (m) => { console.log(`::error::${m}`); process.exit(1); };

const src = path.resolve(env('HDSD_SRC', 'docs/hdsd/web-m'));
const host = env('FTP_HOST');
const user = env('FTP_USER');
const password = env('FTP_PASSWORD');
const port = env('FTP_PORT', '21') || '21';
const protocol = (env('FTP_PROTOCOL', 'ftps') || 'ftps').toLowerCase();
const siteRoot = env('FTP_REMOTE_PATH').replace(/\\/g, '/').replace(/\/+$/, '');
const remoteDir = (env('HDSD_REMOTE_PATH') || (siteRoot ? `${siteRoot}/hdsd` : '')).replace(/\\/g, '/').replace(/\/+$/, '');
const dryRun = env('HDSD_DRY_RUN') === '1';
/** Không đưa lên web: ghi chú soạn thảo và file ẩn. */
const SKIP = [/\.md$/i, /(^|\/)\./, /\.(bak|tmp|log)$/i];

if (!fs.existsSync(src) || !fs.statSync(src).isDirectory()) fail(`Không thấy thư mục soạn HDSD: ${src}`);
const missing = [['FTP_HOST', host], ['FTP_USER', user], ['FTP_PASSWORD', password], ['FTP_REMOTE_PATH hoặc HDSD_REMOTE_PATH', remoteDir]].filter(([, v]) => !v).map(([k]) => k);
if (missing.length && !dryRun) fail(`Thiếu cấu hình: ${missing.join(', ')} — đặt vars FTP_RMMS_* và secret FTP_RMMS_PASSWORD cho repo này.`);
if (!/(^|\/)hdsd$/.test(remoteDir) && !dryRun) fail(`Thư mục đích phải kết thúc bằng /hdsd (đang là "${remoteDir}") — tránh ghi đè chỗ khác của site.`);

function walk(dir, base = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const rel = base ? `${base}/${e.name}` : e.name;
    if (SKIP.some((re) => re.test(rel))) return [];
    return e.isDirectory() ? walk(path.join(dir, e.name), rel) : [rel];
  });
}
const files = walk(src).sort();
if (!files.some((f) => f === 'index.html')) fail(`${src} không có index.html — dừng để không đưa bản thiếu lên web.`);

const scheme = protocol === 'ftps-implicit' ? 'ftps' : 'ftp';
const url = (rel) => {
  const full = `${remoteDir}/${rel}`;
  const encoded = full.split('/').filter(Boolean).map(encodeURIComponent).join('/');
  return `${scheme}://${host}:${port}/${full.startsWith('/') ? '%2F' : ''}${encoded}`;
};

console.log(`HDSD: ${files.length} file từ ${path.relative(process.cwd(), src) || src} → ${user || '(user)'}@${host || '(host)'}:${remoteDir || '(remote)'} [${protocol}]`);
if (dryRun) { files.forEach((f) => console.log(`  ${f}`)); console.log('Dry run — không upload.'); process.exit(0); }

const netrc = path.join(os.tmpdir(), `hdsd-netrc-${process.pid}-${Date.now()}`);
fs.writeFileSync(netrc, `machine ${host}\nlogin ${user}\npassword ${password}\n`, { encoding: 'utf8', mode: 0o600 });
const baseArgs = ['-sS', '--connect-timeout', '30', '--ftp-pasv', '--netrc-file', netrc, '--ftp-create-dirs'];
if (protocol === 'ftps' || protocol === 'ftps-implicit') baseArgs.push('--ssl-reqd');
if (env('FTP_REJECT_UNAUTHORIZED') === 'false') baseArgs.push('-k');
const retryMax = Number(env('FTP_RETRY_MAX', '3')) || 3;

let done = 0;
try {
  for (const rel of files) {
    let err = '';
    for (let i = 1; i <= retryMax; i++) {
      const r = spawnSync('curl', [...baseArgs, '-T', path.join(src, rel), url(rel)], { encoding: 'utf8' });
      if (r.status === 0) { err = ''; break; }
      err = (r.stderr || r.error?.message || `curl exit ${r.status}`).trim();
      if (i < retryMax) spawnSync(process.execPath, ['-e', 'setTimeout(()=>{}, 3000)']);
    }
    if (err) fail(`Upload lỗi (${rel}): ${err}`);
    done += 1;
    console.log(`  ${rel} (${done}/${files.length})`);
  }
} finally {
  fs.rmSync(netrc, { force: true });
}
console.log(`Xong: ${done} file.`);
if (process.env.GITHUB_STEP_SUMMARY) {
  const site = env('FTP_SITE_URL').replace(/\/+$/, '');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### HDSD đã lên web\n\n- ${done} file → \`${remoteDir}\`\n${site ? `- ${site}/hdsd/\n` : ''}`);
}
