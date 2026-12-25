// Link preview images (1200×630): node scripts/og.mjs  →  public/og-{vi,en}.png
import sharp from 'sharp';

const INK = '#1f2147';
const line = (w = 5) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const at = (x, y, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">${body}</g>`;

// cartoon face: shiny eyes, smile, rosy cheeks
const face = (x = 0, y = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <circle cx="-17" cy="0" r="7" fill="${INK}"/><circle cx="17" cy="0" r="7" fill="${INK}"/>
  <circle cx="-14.5" cy="-2.5" r="2.4" fill="#fff"/><circle cx="19.5" cy="-2.5" r="2.4" fill="#fff"/>
  <path d="M-9 13Q0 23 9 13" fill="none" ${line(4)}/>
  <ellipse cx="-29" cy="12" rx="7" ry="4.5" fill="#ff8fa3" opacity=".75"/><ellipse cx="29" cy="12" rx="7" ry="4.5" fill="#ff8fa3" opacity=".75"/>
</g>`;
const tag = (y, text, color) => `<rect x="-46" y="${y}" width="92" height="32" rx="16" fill="#fff" ${line(4)}/>
  <text y="${y + 22}" text-anchor="middle" font-size="19" font-weight="700" fill="${color}">${text}</text>`;

// five buddies, one per strength
const web = `<rect x="-68" y="-55" width="136" height="104" rx="18" fill="#7cc4ff" ${line()}/>
  <path d="M-68-27H68" ${line()}/><circle cx="-50" cy="-41" r="5" fill="#ff6b6b"/><circle cx="-34" cy="-41" r="5" fill="#ffd43b"/><circle cx="-18" cy="-41" r="5" fill="#51cf66"/>
  ${face(0, 4)}${tag(56, 'Web', '#1c7ed6')}`;
const phone = `<rect x="-42" y="-68" width="84" height="130" rx="20" fill="#63e6be" ${line()}/>
  <rect x="-31" y="-50" width="62" height="88" rx="8" fill="#e6fcf5" ${line(3)}/><path d="M-9-59H9M-7 50H7" ${line(4)}/>
  ${face(0, -12, 0.85)}${tag(70, 'Mobile', '#099268')}`;
const pin = `<path d="M0 66C-22 36-55 12-55-20a55 55 0 0 1 110 0C55 12 22 36 0 66z" fill="#ffd43b" ${line()}/>
  ${face(0, -24)}${tag(74, 'GIS', '#e67700')}`;
const star = `<path d="M0-72C9-28 28-9 72 0 28 9 9 28 0 72-9 28-28 9-72 0-28-9-9-28 0-72z" fill="#d0a2ff" ${line()}/>
  ${face(0, -4, 0.8)}${tag(56, 'AI', '#7048e8')}`;
const robot = `<path d="M0-52v-20" ${line()}/><circle cy="-76" r="9" fill="#ffd43b" ${line()}/>
  <rect x="-76" y="-22" width="18" height="34" rx="8" fill="#ffc9c9" ${line()}/><rect x="58" y="-22" width="18" height="34" rx="8" fill="#ffc9c9" ${line()}/>
  <rect x="-60" y="-52" width="120" height="98" rx="28" fill="#ff8787" ${line()}/><rect x="-46" y="-36" width="92" height="66" rx="18" fill="#fff5f5" ${line(3)}/>
  ${face(0, -10, 0.9)}${tag(54, 'RPA', '#e03131')}`;

// original developer character, waving from behind a laptop
const dev = `
  <path d="M-150 250C-150 110-90 72 0 72s150 38 150 178z" fill="#4c6ef5" ${line(6)}/>
  <path d="M-48 80Q0 128 48 80" fill="#364fc7" ${line(6)}/><path d="M-20 108v46M20 108v46" ${line(4)}/>
  <path d="M104 150C170 130 178 70 176 22" fill="none" stroke="${INK}" stroke-width="56" stroke-linecap="round"/>
  <path d="M104 150C170 130 178 70 176 22" fill="none" stroke="#4c6ef5" stroke-width="44" stroke-linecap="round"/>
  <g transform="translate(178 -6) rotate(14)">
    <path d="M-20-6v-30a7 7 0 0 1 14 0v16-24a7 7 0 0 1 14 0v24-18a7 7 0 0 1 14 0v32C22 18 10 28-4 28s-22-9-28-22l-8-16c-3-9 8-13 13-5z" fill="#ffd0ac" ${line()}/>
  </g>
  <path d="M208-52q16 12 16 34M222-70q26 20 26 54" fill="none" ${line()}/>
  <rect x="-24" y="42" width="48" height="46" rx="18" fill="#f5b98f" ${line()}/>
  <circle cx="-94" cy="-22" r="18" fill="#ffd0ac" ${line()}/><circle cx="94" cy="-22" r="18" fill="#ffd0ac" ${line()}/>
  <ellipse cy="-30" rx="94" ry="90" fill="#ffd0ac" ${line(6)}/>
  <path d="M-97-30C-112-112-52-150 4-140c14-20 44-22 60-8-14 0-22 6-24 12 44 10 70 48 57 106-10-26-20-44-34-58C30-62-24-58-60-72c-6 18-18 30-37 42z" fill="#33263f" ${line(6)}/>
  <path d="M-100-34C-108-176 108-176 100-34" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
  <path d="M-100-34C-108-176 108-176 100-34" fill="none" stroke="#ff922b" stroke-width="10" stroke-linecap="round"/>
  <rect x="-118" y="-56" width="32" height="66" rx="15" fill="#ff922b" ${line()}/><rect x="86" y="-56" width="32" height="66" rx="15" fill="#ff922b" ${line()}/>
  <path d="M-58-50q18-12 36-2M22-52q18-10 36 2" fill="none" ${line(6)}/>
  <circle cx="-38" cy="-18" r="10" fill="${INK}"/><circle cx="38" cy="-18" r="10" fill="${INK}"/>
  <circle cx="-34" cy="-22" r="3.5" fill="#fff"/><circle cx="42" cy="-22" r="3.5" fill="#fff"/>
  <circle cx="-38" cy="-18" r="27" fill="none" ${line()}/><circle cx="38" cy="-18" r="27" fill="none" ${line()}/><path d="M-11-20q11-8 22 0" fill="none" ${line()}/>
  <path d="M-26 16Q0 20 26 16C22 50-22 50-26 16z" fill="#c92a4b" ${line()}/><path d="M-13 39q13-10 26 0-13 9-26 0z" fill="#ff8fa3"/>
  <ellipse cx="-68" cy="14" rx="14" ry="9" fill="#ff8fa3" opacity=".7"/><ellipse cx="68" cy="14" rx="14" ry="9" fill="#ff8fa3" opacity=".7"/>`;

const laptop = `<path d="M-132 0q0-14 14-14h236q14 0 14 14v140h-264z" fill="#dee2f0" ${line(6)}/>
  <circle cy="60" r="30" fill="#4c6ef5" ${line()}/><path d="m-9 49-12 11 12 11M9 49l12 11-12 11" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="-168" y="134" width="336" height="24" rx="12" fill="#adb5d6" ${line(6)}/>`;

const cat = `<path d="M62 8c46 4 52-40 26-46" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M62 8c46 4 52-40 26-46" fill="none" stroke="#ffa94d" stroke-width="20" stroke-linecap="round"/>
  <ellipse cx="18" cy="0" rx="72" ry="36" fill="#ffa94d" ${line()}/>
  <path d="M-92-34-86-78-58-56Q-42-60-28-54L-4-74-2-30C6 6-16 30-46 30s-54-22-46-64z" fill="#ffa94d" ${line()}/>
  <path d="M-68-18q8 9 16 0M-36-18q8 9 16 0M-51 0q7 8 14 0" fill="none" ${line(4)}/><path d="M-50-56v13M-38-55v11" ${line(4)}/>
  <text x="14" y="-62" font-size="30" font-weight="700" fill="${INK}">z</text><text x="38" y="-84" font-size="22" font-weight="700" fill="${INK}">z</text>`;
const mug = `<path d="M30-20h12a20 20 0 0 1 0 40H30" fill="none" ${line()}/><path d="M-32-34h64V24q0 18-18 18h-28q-18 0-18-18z" fill="#ff6b6b" ${line()}/>
  ${face(0, -2, 0.62)}<path d="M-12-48q-10-10 0-20t0-20M12-48q-10-10 0-20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;

const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 24a30 30 0 0 1 6-58 40 40 0 0 1 72-12 32 32 0 0 1 48 24 24 24 0 0 1-2 46z" fill="#fff" opacity=".85"/></g>`;
const spark = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-18Q3-3 18 0 3 3 0 18-3 3-18 0-3-3 0-18z" fill="${c}" ${line(3)}/>`;

for (const [lang, name] of [['vi', ['Ninh', 'Phước']], ['en', ['Ninh', 'Phuoc']]]) {
  const words = (extra) => `<text font-size="122" font-weight="800" letter-spacing="-3" ${extra}><tspan x="64" y="176">${name[0]}</tspan><tspan x="64" y="300">${name[1]}</tspan></text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Arial Rounded MT Bold, Helvetica Neue, Arial, sans-serif">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d8ff"/><stop offset="1" stop-color="#fff3d6"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <circle cx="820" cy="300" r="230" fill="#fff" opacity=".45"/>
  ${cloud(505, 92, 0.9)}${cloud(1090, 290, 0.7)}${cloud(470, 340, 0.55)}
  ${spark(652, 112, 1, '#ffd43b')}${spark(978, 250, 0.8, '#ff8fa3')}${spark(590, 290, 0.7, '#63e6be')}${spark(1160, 58, 0.9, '#fff')}
  ${words(`fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"`)}${words(`fill="${INK}"`)}
  <g transform="rotate(-3 250 368)"><rect x="56" y="338" width="388" height="62" rx="31" fill="#ffd43b" ${line()}/><text x="250" y="379" text-anchor="middle" font-size="27" font-weight="700" fill="${INK}">${lang === 'vi' ? 'Phần mềm quản lý' : 'Business software'}</text></g>
  ${at(812, 344, dev)}
  ${at(560, 205, web, -7)}${at(818, 96, star)}${at(1078, 128, phone, 7)}${at(1095, 376, pin, 5)}${at(545, 408, robot, -5)}
  <rect x="-20" y="506" width="1240" height="140" fill="#e8a15f" ${line(6)}/><path d="M0 532H1200" stroke="#fff" stroke-width="6" opacity=".35"/>
  ${at(812, 424, laptop)}
  <circle cx="694" cy="564" r="25" fill="#ffd0ac" ${line()}/>
  ${at(235, 510, cat)}${at(420, 510, mug)}
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(new URL(`../public/og-${lang}.png`, import.meta.url).pathname);
}
