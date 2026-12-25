// Dựng cảnh theo thời gian: window.__step(dt) vẽ khung kế tiếp (render từng khung, lặp lại được).
import { el, inkDefs, pen } from '../lib/ink.ts';
import { makeRig } from './rig.ts';
import { SCENES } from './scenes.ts';
import { EN } from './en.ts';

declare global { interface Window { __DATA: { lang: 'vi' | 'en'; id: string; title: string; solution: string[]; lines: [string, string, string?][]; durs: number[] }; __step(dt: number): void } }
const { lang, id, title, solution, lines, durs } = window.__DATA;
const start: number[] = []; durs.reduce((t, d) => (start.push(t), t + d), 0);
const end = start[start.length - 1] + durs[durs.length - 1];

const svg = el('svg', { viewBox: '0 0 1280 720', width: 1280, height: 720 });
document.getElementById('stage')!.prepend(svg);
const { filter } = inkDefs(svg, 'a');
const world = el('g', { filter }, svg);
pen(world, 6).setAttribute('d', 'M40 590H1240');
const dan = makeRig(world, { top: '#2f8f83', bottom: '#27365f', hair: 'bun' });
const phuoc = makeRig(world, { top: '#c2410c', bottom: '#2b2b2b', hair: 'short' });
const boards = SCENES[id].map((html) => { const g = el('g', { transform: 'translate(290 100)' }, svg) as SVGGElement; g.innerHTML = html;
  if (lang === 'en') g.querySelectorAll('text').forEach((n) => { n.textContent = EN[n.textContent!] ?? n.textContent; });
  return g; });

const $ = (s: string) => document.getElementById(s)!;
$('title').textContent = title;
$('solution').innerHTML = `<h2>${lang === 'en' ? 'Solution' : 'Giải pháp'}</h2>` + solution.map((s) => `<p>${s}</p>`).join('');
const ease = (x: number) => { const c = Math.min(1, Math.max(0, x)); return 1 - (1 - c) ** 3; };

let t = 0;
window.__step = (dt: number) => {
  t += dt;
  let i = 0; while (i < start.length - 1 && t >= start[i + 1]) i++;
  const done = t >= end, local = t - start[i], who = lines[i][0];
  const talking = !done && local < durs[i] - 0.4;
  [[dan, 'dan', 170, 1], [phuoc, 'phuoc', 1110, -1]].forEach(([rig, name, x, dir]: any) => {
    const me = talking && who === name, wave = me ? Math.sin(t * 6) : 0;
    rig.update({ x, y: 590, dir, scale: 2.9, phase: 0, go: 0, dt, t, lean: me ? 2 : 0,
      head: [me ? wave * 0.5 : 0, me ? Math.abs(Math.sin(t * 9)) * 0.9 : Math.sin(t * 1.6) * 0.3],
      near: me ? [58 + wave * 2, 56 + Math.sin(t * 4) * 4] : null, far: null });
  });
  boards.forEach((g, k) => {
    g.style.display = !done && k === i ? '' : 'none';
    if (k !== i) return;
    g.querySelectorAll<SVGGElement>('.a').forEach((n) => { const p = ease((local - Number(n.dataset.d)) / 0.5); n.setAttribute('opacity', String(p)); n.setAttribute('transform', `translate(0 ${(1 - p) * 26 + Math.sin(t * 1.8 + Number(n.dataset.d) * 3) * 2})`); });
    g.querySelectorAll('.run').forEach((n) => n.setAttribute('stroke-dashoffset', String(-t * 60)));
  });
  const sub = $('sub');
  sub.style.opacity = done ? '0' : '1';
  sub.innerHTML = `<b class="${who}">${who === 'dan' ? (lang === 'en' ? 'Host' : 'Dẫn') : lang === 'en' ? 'Phuoc' : 'Phước'}</b> ${lines[i][1]}`;
  $('solution').style.opacity = String(done ? ease((t - end) / 0.5) : 0);
};
window.__step(0);
