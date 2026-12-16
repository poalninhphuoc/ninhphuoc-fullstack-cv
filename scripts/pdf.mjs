// Export vi + en CV pages to PDF with headless Chrome (run: npm run pdf).
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 4398;
const targets = [
  { url: `http://localhost:${PORT}/`, out: 'public/cv-ninh-phuoc-vi.pdf' },
  { url: `http://localhost:${PORT}/en/`, out: 'public/cv-ninh-phuoc-en.pdf' },
];
if (!existsSync(CHROME)) { console.error('Chrome not found. Set CHROME_PATH.'); process.exit(1); }

const build = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit' });
if (build.status !== 0) process.exit(build.status ?? 1);

const server = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { stdio: 'ignore' });
const stop = () => server.kill('SIGTERM');
process.on('exit', stop);

for (let i = 0; i < 50; i++) {
  try { if ((await fetch(targets[0].url)).ok) break; } catch {}
  await new Promise((r) => setTimeout(r, 200));
}

let code = 0;
for (const t of targets) {
  const r = spawnSync(CHROME, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    '--virtual-time-budget=4000', `--print-to-pdf=${t.out}`, t.url,
  ], { stdio: 'ignore' });
  console.log(r.status === 0 ? `✓ ${t.out}` : `✗ ${t.out}`);
  if (r.status !== 0) code = 1;
}
stop();
process.exit(code);
