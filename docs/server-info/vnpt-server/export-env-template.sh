#!/usr/bin/env bash
# Tao ban MAU cua cac file cau hinh (env/<ten>.env.example) de luu vao git:
# giu ten bien va cac gia tri khong bi mat (co bat/tat, dia chi noi bo), che moi gia tri bi mat.
# Ban mau dung de dung lai may chu khi khong con Railway. KHONG chua mat khau.
# Cach chay tren may chu:  bash /opt/rmms/export-env-template.sh
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p env/example
python3 - <<'PY'
import glob, os, re
SECRET_KEY = re.compile(r'(key|secret|password|passwd|token|connectionstring|credential|signature|kid|value|accountid|accesskey|bucket|apikey|pass$)', re.I)
SAFE_VAL = re.compile(r'^(true|false|\d{1,6}|https?://[A-Za-z0-9._:/-]+|[A-Za-z][A-Za-z0-9_.:/+-]{0,60})$', re.I)
def unquote(v):
    v = v.rstrip('\n')
    if len(v) >= 2 and v[0] == v[-1] == "'":
        return v[1:-1]
    if len(v) >= 2 and v[0] == v[-1] == '"':
        return v[1:-1].replace('\\n', '\n').replace('\\$', '$').replace('\\"', '"').replace('\\\\', '\\')
    return v
for path in sorted(glob.glob('env/*.env')):
    name = os.path.basename(path)[:-4]
    kept = masked = 0
    lines = ['# %s - ban mau. Dien cac dong <BI_MAT> roi luu thanh /opt/rmms/env/%s.env (chmod 640).' % (name, name)]
    for line in open(path, encoding='utf-8'):
        if '=' not in line:
            continue
        k, v = line.split('=', 1)
        v = unquote(v)
        is_addr = re.search(r'(Endpoint|Url|BaseUrl|Base)$', k) is not None
        if (SECRET_KEY.search(k) and not is_addr) or '@' in v or not SAFE_VAL.match(v):
            lines.append("%s=<BI_MAT>" % k); masked += 1
        else:
            lines.append("%s='%s'" % (k, v)); kept += 1
    out = 'env/example/%s.env.example' % name
    open(out, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
    os.chmod(out, 0o644)
    print('%-16s giu %2d gia tri, che %2d  -> %s' % (name, kept, masked, out))
print('XONG. Doc lai cac file trong env/example/ truoc khi dua vao git.')
PY
