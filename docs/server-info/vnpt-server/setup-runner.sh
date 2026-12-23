#!/usr/bin/env bash
# Cai GitHub Actions self-hosted runner (nhan rmms-vnpt) de workflow deploy chay ngay tren may nay.
# Chay lai duoc: da dang ky roi thi chi kiem tra dich vu.
# Cach chay tren may chu:  bash /opt/rmms/setup-runner.sh
set -euo pipefail

RUNNER_USER=runner
RUNNER_DIR=/opt/actions-runner
LABEL=rmms-vnpt
DEFAULT_URL=https://github.com/linm-soft-org

if [ "$(id -u)" != "0" ]; then echo "Chay bang root." >&2; exit 1; fi

echo "[1/5] Tai khoan $RUNNER_USER (khong dang nhap bang mat khau, duoc dung docker)"
id "$RUNNER_USER" >/dev/null 2>&1 || useradd -m -s /bin/bash "$RUNNER_USER"
usermod -aG docker "$RUNNER_USER"
# Workflow chay 'docker compose' trong /opt/rmms nen can doc duoc .env
if [ -f /opt/rmms/.env ]; then
  chgrp "$RUNNER_USER" /opt/rmms/.env
  chmod 640 /opt/rmms/.env
fi
mkdir -p "$RUNNER_DIR"
chown "$RUNNER_USER":"$RUNNER_USER" "$RUNNER_DIR"

if [ ! -x "$RUNNER_DIR/config.sh" ]; then
  echo "[2/5] Tai runner (khoang 180 MB, vai phut qua duong quoc te)"
  ver="$(curl -fsSL https://api.github.com/repos/actions/runner/releases/latest | grep -oP '"tag_name":\s*"v\K[^"]+')"
  [ -n "$ver" ] || { echo "Khong lay duoc so phien ban runner." >&2; exit 1; }
  echo "      phien ban $ver"
  sudo -u "$RUNNER_USER" bash -c "cd '$RUNNER_DIR' && curl -fL --retry 3 -o runner.tar.gz 'https://github.com/actions/runner/releases/download/v$ver/actions-runner-linux-x64-$ver.tar.gz' && tar xzf runner.tar.gz && rm runner.tar.gz"
  echo "[3/5] Cai thu vien phu thuoc"
  "$RUNNER_DIR/bin/installdependencies.sh" >/dev/null
else
  echo "[2/5] Runner da tai san - bo qua"
  echo "[3/5] Bo qua"
fi

if [ ! -f "$RUNNER_DIR/.runner" ]; then
  echo "[4/5] Dang ky voi GitHub"
  printf 'URL to chuc hoac repo [%s]: ' "$DEFAULT_URL"
  IFS= read -r url
  url="$(printf '%s' "${url:-$DEFAULT_URL}" | tr -d '[:space:]')"
  printf 'Dan ma dang ky runner (registration token) roi Enter (khong hien chu): '
  IFS= read -rs token
  echo
  token="$(printf '%s' "$token" | tr -d '[:space:]')"
  [ -n "$token" ] || { echo "Chua dan ma." >&2; exit 1; }
  sudo -u "$RUNNER_USER" bash -c "cd '$RUNNER_DIR' && ./config.sh --unattended --url '$url' --token '$token' --name '$(hostname)' --labels '$LABEL' --replace"
  unset token
else
  echo "[4/5] Da dang ky truoc do - bo qua"
fi

echo "[5/5] Cai va khoi dong dich vu"
cd "$RUNNER_DIR"
if ! ./svc.sh status >/dev/null 2>&1; then
  ./svc.sh install "$RUNNER_USER" >/dev/null
fi
./svc.sh start >/dev/null 2>&1 || true
sleep 3
./svc.sh status | grep -E 'Active:|Loaded:' || true
echo
echo "kiem tra docker voi tai khoan $RUNNER_USER: $(sudo -u "$RUNNER_USER" docker ps -q | wc -l) container dang chay"
echo "XONG runner (nhan: $LABEL)"
