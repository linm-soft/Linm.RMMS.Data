#!/usr/bin/env bash
# Giai nen graph OSRM (car) va khoi dong container osrm-backend.
# Truoc khi chay: chep vietnam-clipped.osrm.tar len /opt/rmms/osrm-data/ (xem tai lieu Phan 9).
# Chay lai duoc: neu khong co file tar moi thi chi khoi dong lai va kiem tra.
# Cach chay tren may chu:  bash /opt/rmms/setup-osrm.sh
set -euo pipefail
cd "$(dirname "$0")"

PREFIX=vietnam-clipped
TAR="osrm-data/$PREFIX.osrm.tar"
# sha256 cua file tar tren may build (osrm-data/_export/SHA256SUMS)
EXPECTED_SHA=0429f714bd443f410f0ce77f915bb6d5f75092a9c2b085cfc39babd25c305e27

mkdir -p osrm-data/releases

if [ -f "$TAR" ]; then
  echo "[1/4] Kiem tra file tar (khoang 1 phut)"
  actual="$(sha256sum "$TAR" | cut -d' ' -f1)"
  if [ "$actual" != "$EXPECTED_SHA" ]; then
    echo "File tar KHONG khop ma kiem tra - co the chep chua xong hoac bi hong. Chep lai." >&2
    echo "  mong doi: $EXPECTED_SHA" >&2
    echo "  thuc te : $actual" >&2
    exit 1
  fi
  rel="releases/$(date +%Y%m%d-%H%M)"
  echo "[2/4] Giai nen vao osrm-data/$rel"
  mkdir -p "osrm-data/$rel"
  tar -xf "$TAR" -C "osrm-data/$rel"
  if [ -L osrm-data/current ]; then
    readlink osrm-data/current > osrm-data/previous
  fi
  ln -sfn "$rel" osrm-data/current
  rm -f "$TAR"
else
  echo "[1/4] Khong co file tar moi - dung ban dang co"
  echo "[2/4] Bo qua giai nen"
fi

if [ ! -s "osrm-data/current/$PREFIX.osrm.mldgr" ]; then
  echo "Chua co graph tai osrm-data/current/. Chep $PREFIX.osrm.tar len /opt/rmms/osrm-data/ truoc." >&2
  exit 1
fi
echo "      ban dang dung: $(readlink osrm-data/current) ($(du -sh "osrm-data/$(readlink osrm-data/current)" | cut -f1))"

echo "[3/4] Khoi dong osrm-backend"
docker compose up -d --force-recreate osrm-backend

echo "[4/4] Cho OSRM nap graph (toi da 5 phut)"
ok=""
for i in $(seq 1 60); do
  # Diem thu: Cau Gie (cao toc CT.01)
  if out="$(curl -fsS -m 5 'http://127.0.0.1:5000/nearest/v1/driving/106.0119537,20.2911143' 2>/dev/null)" \
     && printf '%s' "$out" | grep -q '"code":"Ok"'; then
    ok=1
    break
  fi
  if [ "$(docker inspect -f '{{.State.Running}}' osrm-backend 2>/dev/null)" != "true" ]; then
    echo "Container osrm-backend da dung. 20 dong log cuoi:" >&2
    docker logs --tail 20 osrm-backend >&2
    exit 1
  fi
  sleep 5
done
if [ -z "$ok" ]; then
  echo "OSRM chua tra loi sau 5 phut. Xem: docker logs --tail 50 osrm-backend" >&2
  exit 1
fi

echo
echo "tra loi thu : $(printf '%s' "$out" | cut -c1-160)"
echo "RAM dang dung: $(docker stats --no-stream --format '{{.MemUsage}}' osrm-backend)"
echo "XONG osrm"
