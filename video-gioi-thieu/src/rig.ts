// Nhân vật line-art: dùng limb/gait/spring của line-art-animation. Không vẽ mặt, cảm xúc nằm ở dáng người.
import { el, pen, shape, blot, paint, limb, solid, shoe, place, joint, f, pt, PEN, PAPER, type Vec } from '../lib/ink.ts';
import { gait, type Gait } from '../lib/gait.ts';
import { spring, clamp } from '../lib/motion.ts';

export interface RigOpts { top: string; bottom: string; hair: 'bun' | 'short' | 'messy'; seated?: boolean; wide?: boolean; stripes?: string; sleeve?: boolean }
export interface RigState {
  x: number; y: number; dir: 1 | -1; scale: number;
  phase: number; go: number; dt: number; t: number;
  lean?: number;                 // độ nghiêng thân (đơn vị hình)
  head?: Vec;                    // lệch đầu [dx, dy]
  near?: Vec | null; far?: Vec | null;   // đích bàn tay (không gian hình), null = đung đưa theo bước
  slump?: number;                // 0..1 vai xuôi xuống (thở dài, buồn)
  fast?: boolean;                // bước nhanh (hậm hực)
}
export interface Rig { g: SVGGElement; update(s: RigState): void; hands: { near: Vec; far: Vec }; head: Vec; walk: Gait; walkFast: Gait }

const L1 = 17, L2 = 16;

export function makeRig(parent: Element, o: RigOpts): Rig {
  const g = el('g', {}, parent) as SVGGElement;
  const farArm = limb(g, o.wide ? 3.8 : 3.6);
  const legs = [limb(g, o.wide ? 5.4 : 4.4), limb(g, o.wide ? 5.4 : 4.4)];
  const shoes = [blot(g), blot(g)];
  const torso = o.stripes ? el('path', { fill: o.stripes, stroke: 'currentColor', 'stroke-width': PEN, 'stroke-linejoin': 'round' }, g) : (o.top === PAPER ? shape(g) : paint(g, o.top));
  const seam = pen(g, PEN * 0.6);
  const neck = pen(g, PEN * 0.8);
  const head = el('ellipse', { rx: 3.7, ry: 4.7, fill: PAPER, stroke: 'currentColor', 'stroke-width': PEN }, g);
  const hair = blot(g);
  const nearArm = limb(g, 3.6);
  [farArm, nearArm].forEach((a) => { if (o.sleeve !== false && o.top !== PAPER) solid(a, o.top); });
  legs.forEach((l) => solid(l, o.bottom));
  const walk = gait({ kind: 'walk' });
  const walkFast = gait({ kind: 'walk', period: 0.78, stride: 26 });
  const armSpring = [spring(60, 9), spring(60, 9)];
  const out = { g, hands: { near: [0, 0] as Vec, far: [0, 0] as Vec }, head: [0, 0] as Vec, walk, walkFast, update(_s: RigState) {} } as Rig;

  out.update = (s: RigState) => {
    place(g, s.x, s.y, s.dir, s.scale);
    const lean = s.lean ?? 0, slump = s.slump ?? 0;
    let b = 0, sh: Vec, hipY: number;

    if (o.seated) {
      // ngồi: hông cố định, đùi nằm ngang dưới bàn, ống chân thẳng xuống
      hipY = 94; b = 18 + 0.3 * Math.sin(s.t * 1.7) + slump * 1.2;
      const hip: Vec = [40, hipY];
      legs[0].draw([hip, [61, 93.5], [62, 118]], [0.3, 0.8]); shoe(shoes[0], [62, 118.4], 0);
      legs[1].draw([hip, [58, 94.5], [59, 118]], [0.3, 0.8]); shoe(shoes[1], [59, 118.4], 0);
      sh = [41 + lean, 41 + b];
    } else {
      const p = (s.fast ? walkFast : walk).pose(s.phase, s.go);
      b = p.bob + slump * 1.6; hipY = p.hip[1];
      p.feet.forEach((fo, i) => { legs[i].draw([p.hip, fo.knee, fo.ankle], [0.3, 0.8]); shoe(shoes[i], fo.ankle, fo.pitch); });
      g.insertBefore(legs[p.front].g, torso); g.insertBefore(shoes[p.front], torso);
      sh = [41 + lean, 41 + b + slump * 1.0];
      // vạt áo/ống quần mở theo bước chân
      const kF = p.feet[p.front].knee;
      void kF;
    }
    // thân áo
    const hem = o.seated ? hipY + 3 : hipY + (o.wide ? 5 : 7);
    const fx = o.seated ? 47 : Math.max(46.4, o.seated ? 47 : 46.4);
    torso.setAttribute('d', `M${f(sh[0] - 6)} ${f(sh[1] + 1)} Q${f(sh[0] - 1)} ${f(sh[1] - 2.4)} ${f(sh[0] + 5.4)} ${f(sh[1] + 1)} L${f(fx + 0.4)} ${f(sh[1] + 15)} Q${f(fx + 0.8)} ${f((sh[1] + hem) / 2)} ${f(fx - 0.4)} ${f(hem)} L${f(31.2)} ${f(hem + 0.6)} Q${f(32 - lean * 0.4)} ${f((sh[1] + hem) / 2)} ${f(33.4 + lean * 0.3)} ${f(sh[1] + 14)}Z`);
    seam.setAttribute('d', `M${f(sh[0] + 2.4)} ${f(sh[1] + 4)} Q${f(sh[0] + 3.2)} ${f((sh[1] + hem) / 2)} ${f(sh[0] + 2)} ${f(hem - 2)}`);
    // đầu
    const hd = s.head ?? [0, 0];
    const hc: Vec = [42.4 + lean * 1.1 + hd[0], 31.8 + b + hd[1] + slump * 1.2];
    out.head = hc;
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    neck.setAttribute('d', `M${f(hc[0] - 1.8)} ${f(hc[1] + 4.2)} L${f(sh[0] - 1.8)} ${f(sh[1] - 1)} M${f(hc[0] + 1.8)} ${f(hc[1] + 4.2)} L${f(sh[0] + 2)} ${f(sh[1] - 1)}`);
    const hx = hc[0], hy = hc[1];
    if (o.hair === 'bun') hair.setAttribute('d', `M${f(hx - 4.4)} ${f(hy - 0.6)} Q${f(hx - 5.2)} ${f(hy - 5.6)} ${f(hx)} ${f(hy - 5.6)} Q${f(hx + 4)} ${f(hy - 5.4)} ${f(hx + 3.6)} ${f(hy - 1.6)} Q${f(hx + 1)} ${f(hy - 3.2)} ${f(hx - 2.4)} ${f(hy - 1.6)}Z M${f(hx - 3.8)} ${f(hy - 5.8)} a2.8 2.8 0 1 0 0.01 0Z`);
    else if (o.hair === 'short') hair.setAttribute('d', `M${f(hx - 4.2)} ${f(hy + 0.2)} Q${f(hx - 5)} ${f(hy - 5.6)} ${f(hx)} ${f(hy - 5.4)} Q${f(hx + 4.6)} ${f(hy - 5.2)} ${f(hx + 3.8)} ${f(hy - 1)} Q${f(hx + 1)} ${f(hy - 3.4)} ${f(hx - 3)} ${f(hy - 2)}Z`);
    else hair.setAttribute('d', `M${f(hx - 4.2)} ${f(hy + 0.4)} Q${f(hx - 5.4)} ${f(hy - 4.4)} ${f(hx - 3)} ${f(hy - 6.8)} L${f(hx - 1.6)} ${f(hy - 4.6)} L${f(hx)} ${f(hy - 7.6)} L${f(hx + 1.6)} ${f(hy - 5)} L${f(hx + 3.2)} ${f(hy - 6.4)} Q${f(hx + 5)} ${f(hy - 3)} ${f(hx + 3.8)} ${f(hy - 0.8)} Q${f(hx + 1)} ${f(hy - 3.2)} ${f(hx - 3)} ${f(hy - 1.6)}Z`);

    // tay
    const swing = s.go > 0.01 ? (walk.pose(s.phase, 1).feet[0].ankle[0] - 40) / (walk.stride / 2) : 0;
    const fa = armSpring[0].step(-swing * 16 * s.go, s.dt) * Math.PI / 180;
    const na = armSpring[1].step(swing * 14 * s.go, s.dt) * Math.PI / 180;
    const shF: Vec = [sh[0] - 1, sh[1] + 2], shN: Vec = [sh[0] + 1.6, sh[1] + 2.4];
    const armDraw = (A: ReturnType<typeof limb>, sho: Vec, target: Vec | null | undefined, ang: number, key: 'near' | 'far') => {
      let elb: Vec, hand: Vec;
      if (target) { elb = joint(sho, target, L1, L2, -1); hand = target; }
      else { elb = [sho[0] + L1 * Math.sin(ang), sho[1] + L1 * Math.cos(ang)]; hand = [elb[0] + L2 * Math.sin(ang + 0.2), elb[1] + L2 * Math.cos(ang + 0.2)]; }
      A.draw([sho, elb, hand], [0.2, 0.5]); out.hands[key] = hand;
    };
    armDraw(farArm, shF, s.far, fa, 'far');
    armDraw(nearArm, shN, s.near, na, 'near');
    g.appendChild(nearArm.g);
  };
  return out;
}
export { pt, clamp };
