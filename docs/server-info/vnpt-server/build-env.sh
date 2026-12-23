#!/usr/bin/env bash
# Tao file cau hinh /opt/rmms/env/<service>.env tu bien Railway da chep len (env/raw/*.json).
# Doi dia chi noi bo Railway sang ten container tren may nay va doi chuoi ket noi database
# sang database tai cho. Khong in gia tri bi mat. Chay lai duoc (ghi de file .env cu).
# Cach chay tren may chu:  bash /opt/rmms/build-env.sh
set -euo pipefail
cd "$(dirname "$0")"
[ -d env/raw ] || { echo "Chua co env/raw - chay push-railway-env.ps1 tren Windows truoc." >&2; exit 1; }
umask 077
python3 - <<'PY'
import json, os, re, glob, sys

def load_dotenv(path):
    out = {}
    for line in open(path, encoding='utf-8'):
        line = line.strip()
        if line and not line.startswith('#') and '=' in line:
            k, v = line.split('=', 1)
            out[k] = v
    return out

pw = load_dotenv('.env')

# service -> (container database, database, role, bien mat khau trong .env)
DB = {
    'rmms-api':    ('pg-app', 'rmms', 'rmms', 'PG_RMMS_PASSWORD'),
    'auth':        ('pg-app', 'auth', 'auth', 'PG_AUTH_PASSWORD'),
    'map-service': ('pg-gis', 'maps', 'maps', 'PG_MAPS_PASSWORD'),
}
# ten may noi bo Railway -> ten container tren may nay (tat ca nghe cong 8080)
INTERNAL = {
    'rmms-svc.railway.internal': 'rmms-api',
    'linmplatformmapservice.railway.internal': 'map-service',
    'osrm-backend.railway.internal': 'osrm-backend',
    'rmms-auth.railway.internal': 'auth',
    'linmrmmswebservice.railway.internal': 'rmms-web-bff',
    'rmms-mobile-bff.railway.internal': 'rmms-mobile-bff',
}
PUBLIC = {
    'rmms-auth-production.up.railway.app': 'auth',
}
DROP = re.compile(r'^(RAILWAY_.*|LINM_SOFT_(READ|AUTH)_TOKEN|PORT|BUILD_CONFIGURATION|API_HOST_PORT|PG_HOST_PORT|DB_NAME|NIXPACKS_.*)$')
URL = re.compile(r'https?://([A-Za-z0-9.-]+)(:\d+)?')

def rewrite_url(m):
    host = m.group(1)
    target = INTERNAL.get(host) or PUBLIC.get(host)
    return 'http://%s:8080' % target if target else m.group(0)

def quote(v):
    if "'" not in v and '\n' not in v:
        return "'" + v + "'"
    return '"' + v.replace('\\', '\\\\').replace('"', '\\"').replace('$', '\\$').replace('\n', '\\n') + '"'

try:
    import grp
    gid = grp.getgrnam('runner').gr_gid
except Exception:
    gid = None

for raw in sorted(glob.glob('env/raw/*.json')):
    name = os.path.basename(raw)[:-5]
    src = json.load(open(raw, encoding='utf-8'))
    out, changed, warn = {}, [], []
    for k, v in src.items():
        v = str(v)
        if DROP.match(k):
            continue
        if k in ('Database__ConnectionString', 'ConnectionStrings__Default'):
            if name not in DB:
                warn.append('%s: khong co database tai cho cho service nay - giu nguyen' % k)
            else:
                host, db, role, pwkey = DB[name]
                if pwkey not in pw:
                    sys.exit('Thieu %s trong /opt/rmms/.env - chay setup-db.sh truoc.' % pwkey)
                v = 'Host=%s;Port=5432;Database=%s;Username=%s;Password=%s' % (host, db, role, pw[pwkey])
                changed.append('%s -> %s/%s (user %s)' % (k, host, db, role))
            out[k] = v
            continue
        if k.startswith('Camera__Gateway__'):
            out[k] = v          # camera chua nam trong pham vi dot nay
            continue
        nv = URL.sub(rewrite_url, v)
        if nv != v:
            changed.append('%s -> %s' % (k, nv if '@' not in nv else '(da doi)'))
        for h in set(URL.findall(nv)):
            if 'railway' in h[0] or 'rlwy' in h[0]:
                warn.append('%s: van tro ve Railway (%s)' % (k, h[0]))
        out[k] = nv
    out.setdefault('ASPNETCORE_ENVIRONMENT', 'Production')
    out['ASPNETCORE_URLS'] = 'http://+:8080'
    path = 'env/%s.env' % name
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        for k in sorted(out):
            f.write('%s=%s\n' % (k, quote(out[k])))
    os.chmod(path, 0o640)
    if gid is not None:
        os.chown(path, 0, gid)
    print('== %s: %d bien -> %s' % (name, len(out), path))
    for c in changed:
        print('   doi : ' + c)
    for w in warn:
        print('   LUU Y: ' + w)
print('XONG env')
PY
