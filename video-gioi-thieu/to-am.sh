# Tăng âm lượng mọi video lên mức chuẩn video web (-14 LUFS), giữ nguyên hình.
cd "$(dirname "$0")/../public/video"
for f in *.mp4; do
  ffmpeg -y -v error -i "$f" -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 128k -movflags +faststart "tmp-$f" && mv "tmp-$f" "$f"
done
