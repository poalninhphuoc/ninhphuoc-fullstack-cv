// node render.mjs <id> ...            → ../public/video/<id>.mp4 + <id>.webp
// node render.mjs --shot <id> <giây>  → .work/<id>/shot-<giây>.png
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs'; import { spawn } from 'node:child_process';
const req = createRequire(import.meta.url);
const { chromium } = req(path.join(process.env.HOME, '.claude/skills/explainer-video/lib/node_modules/playwright'));
const sharp = req('sharp');
const FPS = 24, TAIL = 3.5;
const raw = process.argv.slice(2), en = raw.includes('--en'), argv = raw.filter((x) => x !== '--en'), shot = argv[0] === '--shot';
const all = JSON.parse(fs.readFileSync(en ? 'kich-ban.en.json' : 'kich-ban.json'));
const W = en ? '.work/en' : '.work', sfx = en ? '-en' : '';
const ids = shot ? [argv[1]] : argv.length ? argv : Object.keys(all);
fs.mkdirSync('../public/video', { recursive: true });
const browser = await chromium.launch();
for (const id of ids) {
  const durs = JSON.parse(fs.readFileSync(`${W}/${id}/durations.json`));
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('pageerror', (e) => console.log('ERR', e.message));
  await page.addInitScript((d) => { window.__DATA = d; }, { id, lang: en ? 'en' : 'vi', ...all[id], durs });
  await page.goto('file://' + path.resolve('index.html'));
  const total = durs.reduce((a, b) => a + b, 0) + TAIL;
  if (shot) {
    let cur = 0;
    for (const t of argv.slice(2).map(Number)) {
      while (cur < t) { await page.evaluate(() => window.__step(1 / 24)); cur += 1 / 24; }
      await page.screenshot({ path: `${W}/${id}/shot-${t}.png` });
    }
  } else {
    const out = `../public/video/${id}${sfx}.mp4`;
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', `${W}/${id}/voice.wav`,
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '23', '-af', 'apad', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-shortest', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.ceil(total * FPS);
    for (let i = 0; i < n; i++) {
      if (i) await page.evaluate((dt) => window.__step(dt), 1 / FPS);
      const jpg = await page.screenshot({ type: 'jpeg', quality: 90 });
      if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i === 3 * FPS) await sharp(jpg).webp({ quality: 82 }).toFile(`../public/video/${id}${sfx}.webp`);
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    console.log('done', out, total.toFixed(1) + 's');
  }
  await page.close();
}
await browser.close();
