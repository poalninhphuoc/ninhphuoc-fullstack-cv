// Link preview images (1200×630): node scripts/og.mjs  →  public/og-{vi,en}.png
import sharp from 'sharp';

// 24×24 line icons, one per strength
const icons = {
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 12.5 8 14.500l2 2M14 12.5l2 2-2 2"/>',
  mobile: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18h2"/>',
  map: '<path d="M12 21s-6.500-5.800-6.500-11a6.500 6.500 0 0 1 13 0c0 5.200-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.400"/>',
  ai: '<path d="M11 4c.8 4.200 2.800 6.200 7 7-4.200.8-6.200 2.800-7 7-.8-4.200-2.800-6.200-7-7 4.200-.8 6.200-2.800 7-7zM18.500 3v4M16.500 5h4M19 17v3M17.500 18.500h3"/>',
  auto: '<path d="M20 12a8 8 0 0 1-14 5.300M4 12a8 8 0 0 1 14-5.300M18 3v4h-4M6 21v-4h4"/>',
};
const nodes = [
  ['web', 'Web', '#60a5fa'], ['mobile', 'Mobile', '#34d399'], ['map', 'GIS', '#fbbf24'],
  ['ai', 'AI', '#c084fc'], ['auto', 'RPA', '#fb7185'],
];
const CX = 860, CY = 315, R = 200;
const at = (i) => { const a = ((-90 + i * 72) * Math.PI) / 180; return [CX + R * Math.cos(a), CY + R * Math.sin(a)]; };
const icon = (k, x, y, size, color) => `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</g>`;

for (const [lang, name] of [['vi', ['Ninh', 'Phước']], ['en', ['Ninh', 'Phuoc']]]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Helvetica Neue, Arial, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1026"/><stop offset="1" stop-color="#1e2a5a"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#3b82f6" stop-opacity=".45"/><stop offset="1" stop-color="#3b82f6" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="${CX}" cy="${CY}" r="320" fill="url(#glow)"/>
  <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="2" stroke-dasharray="3 9"/>
  ${nodes.map(([, , c], i) => { const [x, y] = at(i); return `<path d="M${CX} ${CY}L${x} ${y}" stroke="${c}" stroke-opacity=".55" stroke-width="3"/>`; }).join('')}
  <circle cx="${CX}" cy="${CY}" r="82" fill="#fff"/>
  <text x="${CX}" y="${CY + 22}" text-anchor="middle" font-size="62" font-weight="700" fill="#1e2a5a">NP</text>
  ${nodes.map(([k, label, c], i) => { const [x, y] = at(i); return `<circle cx="${x}" cy="${y}" r="58" fill="#131a3d" stroke="${c}" stroke-width="3"/>${icon(k, x, y - 10, 48, c)}<text x="${x}" y="${y + 38}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${label}</text>`; }).join('')}
  <text font-size="132" font-weight="700" fill="#fff" letter-spacing="-3"><tspan x="80" y="262">${name[0]}</tspan><tspan x="80" y="396">${name[1]}</tspan></text>
  <rect x="84" y="434" width="72" height="6" rx="3" fill="#60a5fa"/>
  <text x="82" y="496" font-size="36" fill="#c7d2fe">Full-stack · R&amp;D</text>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(new URL(`../public/og-${lang}.png`, import.meta.url).pathname);
}
