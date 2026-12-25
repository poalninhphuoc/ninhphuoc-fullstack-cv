# Tạo giọng rồi dựng lại toàn bộ video (cần VoiceStudio đang chạy). Đoạn giọng đã có thì giữ, xoá .mp3 để tạo lại.
set -e
cd "$(dirname "$0")"
node tts.mjs
node tts.mjs --en
node tts.mjs --hd
node tts.mjs --hd --en
../node_modules/.bin/esbuild src/main.ts --bundle --outfile=.work/main.js --target=es2022 --log-level=warning
node render.mjs ai gb nz-erp nz-ops datngop
node render.mjs --en ai gb nz-erp nz-ops datngop
node render-hd.mjs
node render-hd.mjs --en
sh to-am.sh
echo XONG
