#!/usr/bin/env bash
# Dựng Toolshop (sprint5, image dựng sẵn) bằng Docker trên runner CI – theo 00_README.md mục "Chạy Toolshop bằng Docker".
# Lý do: practicesoftwaretesting.com chặn runner GitHub Actions bằng Cloudflare challenge (HTTP 403 "Just a moment...").
# Chỉ chạy trong runner tạm của CI để học (không host công khai – theo lưu ý license của repo Toolshop).
set -euo pipefail
REF="${TOOLSHOP_REF:-main}"
SPRINT="${SPRINT:-sprint5}"
git clone --depth 1 --branch "$REF" https://github.com/testsmith-io/practice-software-testing.git /tmp/pst
cd /tmp/pst
export SPRINT DISABLE_LOGGING=true
cp "$GITHUB_WORKSPACE/scripts/ci/toolshop-ci.override.yml" ./toolshop-ci.override.yml
DC="docker compose -f docker-compose.prod.yml -f toolshop-ci.override.yml"
$DC up --pull missing -d mariadb laravel-api angular-ui web   # bỏ cron (không cần cho UI test)
for i in $(seq 1 60); do
  $DC exec -T mariadb mysqladmin ping -h localhost -u root -proot --silent 2>/dev/null && break
  echo "chờ MariaDB ($i/60)"; sleep 3
done
$DC exec -T laravel-api php artisan migrate:fresh --seed --force
$DC ps
$DC logs --tail 30 web
for i in $(seq 1 60); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8091/status || true)
  [ "$code" = "200" ] && { echo "API sẵn sàng"; break; }; echo "chờ API ($i/60) code=$code"; sleep 5
done
for i in $(seq 1 90); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:4200 || true)
  [ "$code" = "200" ] && { echo "Toolshop UI sẵn sàng"; curl -s http://localhost:8091/status || true; echo; exit 0; }
  echo "chờ UI ($i/90) code=$code"; sleep 5
done
$DC logs --tail 50 angular-ui web
exit 1
