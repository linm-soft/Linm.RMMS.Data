#!/usr/bin/env bash
# Dung hai container Postgres va tao role + database rong cho RMMS.
# Chay lai nhieu lan duoc: khong ghi de mat khau, khong tao lai thu da co.
# Cach chay tren may chu:  bash /opt/rmms/setup-db.sh
set -euo pipefail
cd "$(dirname "$0")"

mkdir -p backup osrm-data

# 1. Sinh mat khau vao .env (chi them bien con thieu)
touch .env
chmod 600 .env
for v in PG_APP_PASSWORD PG_GIS_PASSWORD PG_RMMS_PASSWORD PG_AUTH_PASSWORD PG_FILES_PASSWORD PG_MAPS_PASSWORD; do
  if ! grep -q "^${v}=" .env; then
    printf '%s=%s\n' "$v" "$(openssl rand -hex 24)" >> .env
    echo "da sinh $v"
  fi
done
set -a
. ./.env
set +a

# 2. Khoi dong hai container database
docker compose up -d pg-app pg-gis

wait_healthy() {
  local c="$1" i
  for i in $(seq 1 60); do
    if [ "$(docker inspect -f '{{.State.Health.Status}}' "$c" 2>/dev/null)" = "healthy" ]; then
      echo "$c: healthy"
      return 0
    fi
    sleep 3
  done
  echo "$c: chua healthy sau 180 giay. Xem: docker logs $c" >&2
  return 1
}
wait_healthy pg-app
wait_healthy pg-gis

# 3. Tao role + database + extension (bo qua neu da co)
ensure_db() {
  local c="$1" role="$2" db="$3" pw="$4"
  shift 4
  docker exec -i "$c" psql -U postgres -q -v ON_ERROR_STOP=1 -v role="$role" -v db="$db" -v pw="$pw" <<'SQL'
SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', :'role', :'pw')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = :'role') \gexec
SELECT format('CREATE DATABASE %I OWNER %I', :'db', :'role')
WHERE NOT EXISTS (SELECT 1 FROM pg_database WHERE datname = :'db') \gexec
SQL
  local ext
  for ext in "$@"; do
    docker exec -i "$c" psql -U postgres -q -v ON_ERROR_STOP=1 -d "$db" -c "CREATE EXTENSION IF NOT EXISTS $ext;"
  done
  echo "$c: database $db (owner $role) san sang"
}

ensure_db pg-app rmms  rmms  "$PG_RMMS_PASSWORD"  unaccent
ensure_db pg-app auth  auth  "$PG_AUTH_PASSWORD"  unaccent
ensure_db pg-app files files "$PG_FILES_PASSWORD" unaccent
ensure_db pg-gis maps  maps  "$PG_MAPS_PASSWORD"  postgis unaccent

# 4. Tong ket (khong in mat khau)
echo
docker compose ps
echo
docker exec pg-app psql -U postgres -Atc "SELECT 'pg-app: ' || datname FROM pg_database WHERE datname IN ('rmms','auth','files') ORDER BY 1;"
docker exec pg-gis psql -U postgres -Atc "SELECT 'pg-gis: ' || datname FROM pg_database WHERE datname = 'maps';"
echo "XONG. Mat khau nam trong /opt/rmms/.env"
