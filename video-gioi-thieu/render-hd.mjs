// node render-hd.mjs [id…] — video hướng dẫn từ ảnh chụp thao tác thật, hai cỡ: máy tính và điện thoại.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { spawn } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)(path.join(process.env.HOME, '.claude/skills/explainer-video/lib/node_modules/playwright'));
const en = process.argv.includes('--en'), sfx = en ? '-en' : '';
const all = JSON.parse(fs.readFileSync(en ? 'kich-ban.hd.en.json' : 'kich-ban.hd.json')), FPS = 15, only = process.argv.slice(2).filter((x) => x !== '--en');
const b = await chromium.launch();
for (const id of only.length ? only : Object.keys(all)) for (const M of [false, true]) {
  const dir = `.work/hd/${id}${M ? '-m' : ''}`, vw = `.work/hd/voice${sfx}/${id}`, out = `../public/video/hd-${id}${M ? '-mobile' : ''}${sfx}`;
  const steps = JSON.parse(fs.readFileSync(`${dir}/steps.json`)), durs = JSON.parse(fs.readFileSync(`${vw}/durations.json`)), v = all[id];
  // mốc thời gian từng bước: chia đều thời lượng câu đọc cho các bước của câu đó
  const tl = []; let t = 0;
  v.steps.forEach(([a, z], i) => { const each = Math.max(durs[i] / (z - a + 1), 0.7); for (let k = a; k <= z; k++) { tl.push({ ...steps[k], src: 'data:image/png;base64,' + fs.readFileSync(`${dir}/${steps[k].img}`).toString('base64'), t, d: each, line: i, lineStart: k === a }); t += each; } });
  const lineT = v.steps.map((_, i) => tl.find((s) => s.line === i).t), total = t + 1;
  const [W, H] = M ? [720, 1280] : [1280, 720], shot = M ? { x: 110, y: 96, w: 500, h: 1000, src: 390 } : { x: 112, y: 58, w: 1056, h: 594, src: 1280 };
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(`<style>body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#f6f4ef;font-family:system-ui;color:#1b1b1b;position:relative}div,img{position:absolute;box-sizing:border-box}
  #h{left:0;width:${W}px;top:${M ? 30 : 14}px;text-align:center;font-weight:800;font-size:${M ? 34 : 24}px}
  #s{left:${shot.x}px;top:${shot.y}px;width:${shot.w}px;height:${shot.h}px;border:2px solid #1b1b1b;border-radius:${M ? 30 : 10}px;overflow:hidden;background:#fff}#s img{left:0;top:0;width:100%}
  #r{border:4px solid #c2410c;border-radius:10px}#dot{width:34px;height:34px;margin:-17px;border-radius:50%;background:#c2410ccc;border:3px solid #fff}
  #c{left:${M ? 30 : 112}px;width:${M ? 660 : 1056}px;bottom:${M ? 28 : 8}px;min-height:${M ? 130 : 52}px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${M ? 30 : 21}px;background:#fffdf6;border:2px solid #1b1b1b;border-radius:14px;padding:6px 18px}
  #n{left:${M ? 40 : 780}px;width:${M ? 640 : 470}px;top:${M ? 110 : 70}px;background:#1f2937;color:#fff;border-radius:18px;padding:14px 18px;font-size:${M ? 27 : 19}px;box-shadow:0 10px 30px #0006}#n small{display:block;color:#fdba74;font-size:${M ? 19 : 13}px;margin-bottom:4px}</style>
  <div id="h">${v.title}</div><div id="s"><img id="i"></div><div id="r"></div><div id="dot"></div><div id="c"></div><div id="n"><small>GB · ${en ? 'Sample notification' : 'Thông báo minh hoạ'}</small><span></span></div>`);
  await p.evaluate(({ tl, notes, texts, lineT, shot }) => {
    const $ = (s) => document.querySelector(s); let cur = -1;
    window.__step = async (t) => {
      let k = tl.findIndex((s) => t < s.t + s.d); if (k < 0) k = tl.length - 1; const s = tl[k];
      if (k !== cur) { cur = k; $('#i').src = s.src; await $('#i').decode(); }
      const sc = shot.w / shot.src, bx = s.box;
      $('#r').style.display = $('#dot').style.display = bx ? 'block' : 'none';
      if (bx) { const g = 4 + 3 * Math.abs(Math.sin(t * 5)); Object.assign($('#r').style, { left: shot.x + bx.x * sc - g + 'px', top: shot.y + bx.y * sc - g + 'px', width: bx.width * sc + 2 * g + 'px', height: bx.height * sc + 2 * g + 'px' });
        const u = Math.min(1, (t - s.t) / Math.min(0.5, s.d * 0.6)), a = tl[k - 1]?.box ?? bx, e = u * u * (3 - 2 * u);
        const from = [a.x + a.width / 2, a.y + a.height / 2], to = [bx.x + bx.width / 2, bx.y + bx.height / 2];
        $('#dot').style.left = shot.x + (from[0] + (to[0] - from[0]) * e) * sc + 'px'; $('#dot').style.top = shot.y + (from[1] + (to[1] - from[1]) * e) * sc + 'px'; }
      $('#c').textContent = texts[s.line];
      const n = notes[s.line], age = t - lineT[s.line];
      $('#n').style.display = n ? 'block' : 'none';
      if (n) { $('#n span').textContent = n; const q = Math.min(1, age / 0.35); $('#n').style.opacity = q; $('#n').style.transform = `translateY(${(1 - q) * -40}px)`; }
    };
  }, { tl, notes: v.notes, texts: v.lines.map((l) => l[1]), lineT, shot });
  // tiếng: chèn từng câu đúng mốc của nó (câu nhiều bước có thể dài hơn giọng đọc)
  const inputs = durs.flatMap((_, i) => ['-i', `${vw}/seg${i}.wav`]);
  const mix = durs.map((_, i) => `[${i + 1}]adelay=${Math.round(lineT[i] * 1000)}:all=1[a${i}]`).join(';') + ';' + durs.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${durs.length}:normalize=0,apad[a]`;
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', ...inputs, '-filter_complex', mix, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-crf', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', `${out}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.ceil(total * FPS), poster = Math.round(n * 0.75);
  for (let f = 0; f < n; f++) {
    await p.evaluate((t) => window.__step(t), f / FPS);
    const img = await p.screenshot({ type: 'jpeg', quality: 88 });
    if (f === poster) fs.writeFileSync(`${out}.jpg`, img);
    if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise((r, j) => ff.on('close', (c) => (c ? j(new Error('ffmpeg ' + c)) : r())));
  await p.close(); console.log('done', out, total.toFixed(1) + 's');
}
await b.close();
