#!/usr/bin/env bash
# Chep MOT database tu Railway ve may chu nay (chi DOC tu Railway, khong sua gi ben do).
# Cach chay:   bash /opt/rmms/copy-db.sh <rmms|auth|files|maps> [--replace] [--from-file]
#   --replace    xoa database dich roi chep lai tu dau (dung khi chep lan 2, vd luc chuyen doi)
#   --from-file  khong goi Railway; nap tu file da co san o /opt/rmms/backup/<ten>.dump
#                (dung cho database khong co dia chi cong khai tren Railway)
# Script se hoi URL nguon (DATABASE_PUBLIC_URL tren Railway); URL khong hien khi dan
# va khong luu vao lich su lenh.
set -uo pipefail
cd "$(dirname "$0")"

name="${1:-}"
replace=""
from_file=""
for arg in "${@:2}"; do
  case "$arg" in
    --replace)   replace="--replace" ;;
    --from-file) from_file="1" ;;
    *) echo "Tham so khong hop le: $arg (chi nhan --replace, --from-file)" >&2; exit 2 ;;
  esac
done
case "$name" in
  rmms|auth|files) container=pg-app; image=postgres:18; base_ext="unaccent" ;;
  maps)            container=pg-gis; image=postgis/postgis:16-3.4-alpine; base_ext="postgis unaccent" ;;
  *) echo "Cach dung: bash copy-db.sh <rmms|auth|files|maps> [--replace] [--from-file]" >&2; exit 2 ;;
esac
role="$name"
db="$name"
dump="backup/$name.dump"
mkdir -p backup

psql_admin() { docker exec -i "$container" psql -U postgres -q -v ON_ERROR_STOP=1 "$@"; }

# 0. Dich da co du lieu chua?
existing="$(psql_admin -d "$db" -Atc "SELECT count(*) FROM pg_tables WHERE tableowner = '$role';")" || {
  echo "Khong ket noi duoc database $db tren $container. Da chay setup-db.sh chua?" >&2; exit 1; }
if [ "$existing" != "0" ] && [ "$replace" != "--replace" ]; then
  echo "Database $db da co $existing bang. Muon xoa va chep lai: them --replace" >&2
  exit 1
fi

if [ -n "$from_file" ]; then
  if ! docker exec -i "$container" pg_restore -l < "$dump" > /dev/null 2>&1; then
    echo "Khong doc duoc $dump (thieu file hoac file hong). Chep file len /opt/rmms/$dump truoc." >&2
    exit 1
  fi
  echo "[1/3] Dung file co san: $dump ($(du -h "$dump" | cut -f1))"
else
  # 1. Hoi URL nguon
  printf 'Dan DATABASE_PUBLIC_URL cua database "%s" tren Railway roi Enter (khong hien chu): ' "$name"
  IFS= read -rs SRC
  echo
  SRC="$(printf '%s' "$SRC" | tr -d '[:space:]')"
  case "$SRC" in
    *://*://*) echo "URL bi dan HAI lan (dinh vao nhau). Chay lai va chi bam chuot phai MOT lan." >&2; exit 1 ;;
  esac
  case "$SRC" in
    postgres://*|postgresql://*) ;;
    *) echo "URL phai bat dau bang postgresql:// - chua chep gi." >&2; exit 1 ;;
  esac
  case "$SRC" in
    *railway.internal*) echo "Day la URL noi bo cua Railway. Can bien DATABASE_PUBLIC_URL (co proxy.rlwy.net)." >&2; exit 1 ;;
  esac
  export SRC

  # 2. Dump tu Railway ra file
  echo "[1/3] Dang dump tu Railway -> $dump (co the lau, dung dong cua so)"
  start=$(date +%s)
  if ! docker run --rm -e SRC "$image" sh -c 'pg_dump -Fc --no-owner --no-acl -d "$SRC"' > "$dump.tmp"; then
    rm -f "$dump.tmp"
    unset SRC
    echo "Dump that bai - database dich chua bi dong toi." >&2
    exit 1
  fi
  unset SRC
  mv "$dump.tmp" "$dump"
  echo "      xong: $(du -h "$dump" | cut -f1) trong $(( $(date +%s) - start )) giay"
fi

# 3. Lam sach dich neu --replace
if [ "$replace" = "--replace" ]; then
  echo "[2/3] Xoa va tao lai database $db"
  psql_admin -c "DROP DATABASE IF EXISTS \"$db\" WITH (FORCE);" || exit 1
  psql_admin -c "CREATE DATABASE \"$db\" OWNER \"$role\";" || exit 1
else
  echo "[2/3] Database $db dang rong - giu nguyen"
fi

# Extension: tao truoc bang quyen quan tri (role ung dung khong co quyen tao)
exts="$base_ext $(docker exec -i "$container" pg_restore -l < "$dump" | awk '$4 == "EXTENSION" { print $6 }' | tr '\n' ' ')"
for ext in $(printf '%s\n' $exts | sort -u); do
  if ! psql_admin -d "$db" -c "CREATE EXTENSION IF NOT EXISTS \"$ext\" CASCADE;"; then
    echo "      CANH BAO: khong tao duoc extension $ext (image thieu?) - bao lai de xu ly" >&2
  fi
done

# 4. Restore
echo "[3/3] Dang restore vao $container/$db"
docker exec -i "$container" pg_restore -U postgres -d "$db" --no-owner --role="$role" < "$dump" 2> "backup/$name.restore.log"
rc=$?
errs="$(grep -c 'pg_restore: error' "backup/$name.restore.log" || true)"
if [ "$rc" -ne 0 ]; then
  echo "      pg_restore bao $errs loi (loi o dong COMMENT ON EXTENSION la binh thuong). 20 dong dau:"
  head -n 20 "backup/$name.restore.log"
  echo "      log day du: /opt/rmms/backup/$name.restore.log"
fi

# 5. Tong ket
echo
psql_admin -d "$db" -At <<SQL
SELECT 'so bang      : ' || count(*) FROM pg_tables WHERE tableowner = '$role';
SELECT 'dung luong   : ' || pg_size_pretty(pg_database_size('$db'));
SQL
if [ "$(psql_admin -d "$db" -Atc "SELECT to_regclass('public.\"__EFMigrationsHistory\"') IS NOT NULL;")" = "t" ]; then
  psql_admin -d "$db" -At <<'SQL'
SELECT 'so migration : ' || count(*) FROM "__EFMigrationsHistory";
SELECT 'migration moi: ' || max("MigrationId") FROM "__EFMigrationsHistory";
SQL
fi
echo "XONG $name"
