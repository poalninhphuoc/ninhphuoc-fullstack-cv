// Tạo giọng bằng VoiceStudio local, ghép thành một file tiếng cho mỗi video.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const en = process.argv.includes('--en');
const hd = process.argv.includes('--hd');
const all = JSON.parse(fs.readFileSync(hd ? (en ? 'kich-ban.hd.en.json' : 'kich-ban.hd.json') : en ? 'kich-ban.en.json' : 'kich-ban.json'));
const VOICES = { dan: 'cf240b37', phuoc: 'c6905624' };
const run = (c, a) => execFileSync(c, a, { encoding: 'utf8' }).trim();
const dur = (f) => +run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
for (const [id, v] of Object.entries(all)) {
  const w = hd ? `.work/hd/voice${en ? '-en' : ''}/${id}` : en ? `.work/en/${id}` : `.work/${id}`; fs.mkdirSync(w, { recursive: true });
  const durs = [], wavs = [];
  for (const [i, [who, text, say]] of v.lines.entries()) {
    const mp3 = `${w}/seg${i}.mp3`, wav = `${w}/seg${i}.wav`;
    if (!fs.existsSync(mp3)) {
      const r = await fetch('http://127.0.0.1:3900/v1/audio/speech', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'omnivoice', voice: VOICES[who], language: en ? 'en' : 'vi', response_format: 'mp3', speed: who === 'phuoc' ? 1.3 : 1.08, input: say ?? text }) });
      if (!r.ok) throw new Error(`${id} ${i}: ${r.status} ${await r.text()}`);
      fs.writeFileSync(mp3, Buffer.from(await r.arrayBuffer()));
    }
    run('ffmpeg', ['-y', '-v', 'error', '-i', mp3, '-ar', '24000', '-ac', '1', '-af', 'apad=pad_dur=0.35', wav]);
    durs.push(+dur(wav).toFixed(3)); wavs.push(`file 'seg${i}.wav'`);
  }
  fs.writeFileSync(`${w}/list.txt`, wavs.join('\n'));
  run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', `${w}/list.txt`, `${w}/voice.wav`]);
  fs.writeFileSync(`${w}/durations.json`, JSON.stringify(durs));
  console.log(id, durs.join(' '), '=', dur(`${w}/voice.wav`).toFixed(1));
}
