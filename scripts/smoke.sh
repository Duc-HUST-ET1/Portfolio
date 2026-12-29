#!/usr/bin/env bash
# Kiểm tra một bản đang chạy. Dùng: smoke.sh <url> <commit mong đợi>
# Đặt CONTAINER=1 để kiểm tra thêm health và header bảo mật (GitHub Pages không có).
set -euo pipefail
url="${1%/}"; commit="$2"
get() { curl -fsS --max-time 10 "$@"; }

for i in $(seq 1 ${TRIES:-20}); do
  got="$(get "$url/version.json?t=$i" 2>/dev/null | jq -r .commit 2>/dev/null || true)"
  [ "$got" = "$commit" ] && break
  [ "$i" = "${TRIES:-20}" ] && { echo "LỖI: đang chạy bản '${got:-không rõ}', cần '$commit'"; exit 1; }
  sleep "${DELAY:-3}"
done
echo "OK  đúng bản ${commit:0:7}"

page="$(get "$url/")"
grep -q '<canvas id="scene"' <<<"$page" || { echo "LỖI: trang chủ thiếu cảnh 3D"; exit 1; }
echo "OK  trang chủ"
for f in app.js style.css; do get -o /dev/null "$url/$f"; echo "OK  $f"; done

if [ "${CONTAINER:-0}" = 1 ]; then
  get -o /dev/null "$url/health" || { echo "LỖI: health"; exit 1; }
  head="$(get -o /dev/null -D - "$url/")"
  for h in content-security-policy x-content-type-options; do
    grep -qi "^$h:" <<<"$head" || { echo "LỖI: thiếu header $h"; exit 1; }
  done
  echo "OK  health và header bảo mật"
fi
