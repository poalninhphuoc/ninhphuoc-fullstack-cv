// Hình minh hoạ cho từng câu thoại, vẽ trong khung 700×400. Không dùng dữ liệu thật.
const INK = '#1c1c1c', RED = '#c2410c', TEAL = '#2f8f83', AMB = '#e0a23c', BLUE = '#2563eb', PAPER = '#fffdf6';
const a = (d: number, body: string) => `<g class="a" data-d="${d}">${body}</g>`;
const box = (x: number, y: number, w: number, h: number, fill = PAPER, r = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
const tx = (x: number, y: number, s: string, size = 24, fill = INK, w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
const line = (d: string, color = INK, width = 4, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const dot = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="3"/>`;
const flow = (d: string, color: string) => line(d, color, 5) + line(d, '#fff', 3, 'class="run" stroke-dasharray="6 22"');
const phone = (x: number, y: number, inner: string) => box(x, y, 150, 280, INK, 26) + box(x + 9, y + 22, 132, 236, PAPER, 10) + inner;
const lines = (x: number, y: number, n: number, w: number) => Array.from({ length: n }, (_, i) => line(`M${x} ${y + i * 24}h${i % 2 ? w * 0.7 : w}`, '#999', 6)).join('');
const card = (x: number, y: number, label: string, color: string) => box(x, y, 180, 130) + box(x, y, 180, 36, color) + tx(x + 90, y + 26, label, 20, '#fff') + lines(x + 24, y + 62, 3, 130);
const check = (x: number, y: number) => dot(x, y, 30, TEAL) + line(`M${x - 13} ${y}l9 10 18-20`, '#fff', 6);
const fiber = ['#2563eb', '#ea580c', '#16a34a', '#92400e', '#64748b', '#e2e8f0', '#dc2626', '#18181b', '#eab308', '#7c3aed', '#ec4899', '#06b6d4'];
const house = (x: number, y: number, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + box(-70, 0, 140, 110, PAPER, 4) + `<path d="M-90 4L0-70 90 4Z" fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + box(-20, 50, 40, 60, AMB, 3) + '</g>';
const pin = (x: number, y: number, c = RED) => `<path d="M${x} ${y}c-10-16-24-28-24-44a24 24 0 0 1 48 0c0 16-14 28-24 44z" fill="${c}" stroke="${INK}" stroke-width="3"/>` + dot(x, y - 45, 8, PAPER);
const map = box(90, 40, 520, 320, '#eef1e8') + line('M110 260Q250 200 340 250T590 190', '#fff', 16) + line('M300 60Q330 180 270 340', '#fff', 14) + line('M470 60L520 340', '#fff', 12);

const bubble = (x: number, y: number, w: number, s: string, mine = false) => box(x, y, w, 52, mine ? BLUE : '#fff6dc', 26) + tx(x + w / 2, y + 34, s, 21, mine ? '#fff' : INK);
const bot = (x: number, y: number) => line(`M${x} ${y - 60}v-28`) + dot(x, y - 94, 9, AMB) + box(x - 75, y - 60, 150, 120, '#27365f', 30) + dot(x - 28, y - 8, 13, '#fff') + dot(x + 28, y - 8, 13, '#fff') + line(`M${x - 26} ${y + 28}q26 18 52 0`, '#fff', 5);
const chip = (x: number, y: number, s: string, c: string) => box(x, y, 150, 56, c, 28) + tx(x + 75, y + 37, s, 23, '#fff');

export const SCENES: Record<string, string[]> = {
  ai: [
    a(0.1, box(80, 80, 180, 180, '#27365f', 90) + dot(190, 140, 34, AMB) + dot(208, 128, 32, '#27365f') + tx(170, 310, '22:00', 36)) + a(0.9, bubble(310, 90, 250, 'Shop ơi, còn đó không?')) + a(2, bubble(330, 170, 190, 'Alo…?')) + a(3.2, tx(600, 300, '?', 100, RED)),
    a(0.1, bot(350, 190)) + a(0.9, chip(40, 70, 'Zalo', BLUE) + flow('M190 98L275 170', TEAL)) + a(1.7, chip(40, 260, 'Telegram', '#0891b2') + flow('M190 288L275 215', TEAL)) + a(2.8, box(470, 160, 200, 62, '#fff6dc', 14) + tx(570, 200, 'DatNgop', 30, RED, 900) + flow('M425 190H470', TEAL)),
    a(0.1, bot(230, 210)) + a(0.6, tx(480, 250, '?', 150, RED)),
    a(0.1, bubble(30, 60, 270, 'Anh cần tư vấn ạ?', true)) + a(1, bubble(100, 130, 200, 'Ừ, nhà đất')) + a(2, bubble(30, 200, 270, 'Khu vực nào ạ?', true)) + a(1.4, box(380, 50, 290, 260) + tx(525, 95, 'HỒ SƠ KHÁCH', 26)) + ['Nhu cầu', 'Khu vực', 'Diện tích'].map((s, i) => a(2.2 + i * 0.8, check(425, 145 + i * 62) + tx(550, 153 + i * 62, s, 23))).join('') + a(5, bubble(60, 300, 240, 'Diện tích ạ?', true)),
    a(0.1, bot(200, 210)) + a(0.5, box(380, 100, 260, 160, '#fff6dc') + tx(510, 195, 'Việc khó', 34, RED)),
    a(0.1, bot(120, 210)) + a(0.7, flow('M210 200H430', TEAL) + box(250, 120, 140, 60) + lines(270, 140, 2, 100)) + a(1.4, dot(530, 130, 45, '#f1d3b3') + line('M460 300q70-190 140 0', INK, 8) + line('M485 120a45 45 0 0 1 90 0', INK, 10)) + a(2.4, check(625, 110)),
  ],
  gb: [
    a(0.1, card(30, 60, 'CHẤM CÔNG', RED)) + a(0.9, card(260, 190, 'KHO', AMB)) + a(1.7, card(490, 80, 'TIỀN', TEAL)) + a(2.6, tx(120, 320, '?', 90, RED)) + a(3, tx(590, 330, '?', 70, RED)),
    a(0.1, box(230, 90, 240, 220, '#27365f') + box(245, 105, 210, 160) + tx(350, 160, 'GB', 56, RED, 900) + lines(275, 195, 3, 150) + line('M310 310v30h80v-30M270 345h160')) +
      ['Nhân sự', 'Chấm công', 'Đơn hàng', 'Kho', 'Thu chi'].map((s, i) => { const [x, y] = [[20, 40], [15, 170], [40, 300], [530, 80], [520, 250]][i]; return a(0.6 + i * 0.55, box(x, y, 155, 56, '#fff6dc') + tx(x + 77, y + 37, s, 23) + flow(`M${x < 300 ? x + 155 : x} ${y + 28}L${x < 300 ? 230 : 470} 200`, TEAL)); }).join(''),
    a(0.1, box(230, 70, 240, 260) + tx(350, 120, 'ĐƠN HÀNG', 28) + lines(260, 160, 5, 180)) + a(1, tx(570, 230, '?', 100, RED)),
    a(0.1, line('M80 120H470', '#bbb', 6)) + ['Tạo', 'Gửi', 'Duyệt'].map((s, i) => a(0.3 + i * 0.9, check(80 + i * 195, 120) + tx(80 + i * 195, 190, s))).join('') + a(3, phone(545, 80, check(620, 180) + lines(570, 250, 3, 100))),
    a(0.1, box(150, 80, 400, 230, '#fff6dc') + tx(350, 150, 'BẢN DEMO', 46, RED, 900) + tx(350, 200, 'dữ liệu mẫu', 28) + box(250, 230, 200, 52, INK, 26) + tx(350, 264, 'Xem thử →', 24, '#fff')),
  ],
  'nz-erp': [
    a(0.1, line('M160 60V370M125 90h70M135 130h50', INK, 8) + dot(188, 175, 16, AMB) + line('M188 191l-4 50-18 34M184 241l16 34M186 205l-26 14', INK, 7)) + a(1.2, box(400, 190, 230, 130) + box(445, 100, 140, 90, '#27365f') + lines(465, 130, 2, 90) + line('M430 320v40M600 320v40') + tx(515, 265, '?', 60, RED)),
    a(0.1, phone(70, 50, dot(145, 160, 34, '#f1d3b3') + line('M105 250q40-60 80 0', INK, 5) + line('M95 120v-18h18M195 120v-18h-18M95 215v18h18M195 215v18h-18', TEAL, 6))) + a(1.2, box(300, 80, 340, 240, '#eef1e8') + line('M310 250Q420 160 640 210', '#fff', 18) + pin(470, 215)) + a(2.6, check(600, 110)),
    a(0.1, line('M350 320V140M310 320h80M350 140l-40 180M350 140l40 180', INK, 7) + line('M290 110q60-60 120 0M315 135q35-32 70 0', '#999', 8)) + a(0.6, line('M270 70L430 230', RED, 12)) + a(1, tx(530, 180, '?', 100, RED)),
    a(0.1, phone(30, 50, [0, 1, 2].map((i) => box(52, 95 + i * 60, 106, 46, '#fff6dc', 8) + tx(105, 125 + i * 60, 'chờ gửi', 18)).join(''))) + a(1, flow('M200 190H370', TEAL) + tx(285, 160, 'có mạng', 22, TEAL)) + a(1.6, box(390, 130, 110, 130, '#27365f') + lines(410, 160, 4, 70)) + a(3.2, box(530, 80, 160, 240) + tx(610, 118, 'LƯƠNG', 22) + [60, 100, 140].map((h, i) => box(550 + i * 46, 300 - h, 30, h, TEAL, 4)).join('')),
  ],
  'nz-ops': [
    a(0.1, fiber.slice(0, 8).map((c, i) => line(`M60 ${90 + i * 32}C300 ${360 - i * 40} 380 ${20 + ((i * 3) % 8) * 46} 640 ${330 - i * 32}`, c, 6)).join('')) + a(1.4, dot(350, 200, 62, PAPER) + tx(350, 228, '?', 80, RED)),
    a(0.1, map + flow('M150 300L260 190 400 230 520 110', BLUE) + [[150, 300], [260, 190], [400, 230], [520, 110]].map(([x, y]) => dot(x, y, 11, AMB)).join('')) + a(2.6, box(90, 40, 520, 320) + box(175, 100, 70, 220, '#e5e7eb', 6) + box(455, 100, 70, 220, '#e5e7eb', 6) + fiber.slice(0, 6).map((c, i) => flow(`M245 ${125 + i * 34}C340 ${125 + i * 34} 360 ${125 + ((i * 5) % 6) * 34} 455 ${125 + ((i * 5) % 6) * 34}`, c)).join('')),
    a(0.1, [0, 1, 2].map((i) => box(70, 90 + i * 85, 220, 60, '#fff6dc', 6)).join('') + line('M60 70v290M300 70v290', INK, 8)) + a(0.9, box(430, 190, 140, 120, AMB) + line('M455 190v-40a45 45 0 0 1 90 0v40', INK, 12) + dot(500, 245, 14, INK)) + a(1.6, tx(630, 140, '?', 80, RED)),
    a(0.1, box(40, 80, 250, 250) + tx(165, 125, 'KHO', 28) + ['Nhập', 'Xuất', 'Tồn'].map((s, i) => box(65, 145 + i * 55, 200, 42, '#fff6dc', 8) + tx(165, 174 + i * 55, s, 21)).join('')) + a(2, box(330, 80, 330, 250) + tx(495, 125, 'NHẬT KÝ', 28) + [0, 1, 2, 3].map((i) => dot(365, 165 + i * 45, 11, [TEAL, BLUE, AMB, RED][i]) + line(`M395 ${165 + i * 45}h${i % 2 ? 180 : 230}`, '#999', 7)).join('')),
  ],
  datngop: [
    a(0.1, house(150, 220)) + a(0.8, box(290, 70, 150, 80, '#fff6dc') + tx(365, 122, '$', 48, TEAL, 900)) + a(1.3, box(400, 180, 150, 80, '#fff6dc') + tx(475, 232, '$$', 48, AMB, 900)) + a(1.8, box(500, 290, 150, 80, '#fff6dc') + tx(575, 342, '$$$', 48, RED, 900)) + a(2.4, tx(590, 140, '?', 90, RED)),
    a(0.1, map + [[130, 70, 150, 100, TEAL], [300, 130, 130, 90, AMB], [440, 220, 140, 110, RED], [150, 220, 100, 90, AMB]].map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" opacity=".35"/>`).join('')) + a(1.2, pin(360, 200)) + a(2.6, box(440, 40, 220, 130) + tx(550, 80, 'GIÁ NHÀ NƯỚC', 20) + lines(465, 110, 3, 170)),
    a(0.1, house(330, 200, 1.4) + dot(440, 250, 75, 'rgba(160,210,255,.45)') + line('M495 305l70 65', INK, 16)) + a(0.6, tx(560, 130, '?', 100, RED)),
    a(0.1, box(40, 110, 220, 180, '#27365f') + tx(150, 225, 'AI', 70, '#fff', 900)) + a(1, flow('M260 200H360', TEAL) + house(440, 190) + tx(440, 360, 'giá ước tính', 24, TEAL)) + a(2.6, box(520, 50, 160, 70, '#fff6dc', 30) + tx(600, 94, 'Giá đất?', 22)) + a(3.4, box(545, 140, 140, 70, BLUE, 30) + tx(615, 184, 'Dạ đây ạ', 22, '#fff')),
  ],
};
