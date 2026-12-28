/**
 * The "venom" button effect (see VenomButton.tsx). A glossy capsule whose skin moves on its own; when a mouse comes
 * within ENGAGE px, separate strands lash out, stick to the cursor and reel a look-alike of it onto the button.
 * Pull away and they stretch, thin and tear one by one, thinnest first.
 *
 * Built to sit inside a long, scrolling page:
 * - The strands only answer a mouse (`venom` is false for touch and coarse pointers): on phones it is the living
 *   button alone, so nothing gets in the way of scrolling or tapping.
 * - The three full-screen canvases (and the goo filter on one of them) are hidden and skipped whenever no strand,
 *   drop or swelling is showing, so an idle button costs one small canvas.
 * - The loop stops while the button is off screen and nothing is attached.
 * - Under prefers-reduced-motion nothing moves: the skin is drawn once and the strands never come out.
 */

export interface VenomElements {
  btn: HTMLElement;
  floor: HTMLElement;
  skin: HTMLCanvasElement;
  goo: HTMLCanvasElement;
  silk: HTMLCanvasElement;
  front: HTMLCanvasElement;
  cursor: HTMLElement;
}

export interface VenomOptions {
  /** The venom colour; match the capsule's body so the strands look like they flow out of it. */
  ink: string;
  /** Strands on (a mouse and motion allowed). Off: the skin moves and the button floats and tilts, nothing more. */
  venom: boolean;
  reducedMotion: boolean;
}

type Mode = 'off' | 'reach' | 'hold' | 'recoil';

interface Strand {
  w0: number;
  w1: number;
  sp: number;
  lAt: number;
  th: number;
  leave: boolean;
  sn: number;
  stiff: number;
  curl: number;
  slack: number;
  phase: number;
  wAmp: number;
  wLen: number;
  wSpd: number;
  x: Float32Array;
  y: Float32Array;
  ox: Float32Array;
  oy: Float32Array;
  r0x: number;
  r0y: number;
  r1x: number;
  r1y: number;
  t0x: number;
  t0y: number;
  t1x: number;
  t1y: number;
  mode: Mode;
  t: number;
  reach: number;
  reachV: number;
  nat: number;
  ext: number;
  grip: number;
  neck: number;
  base: number;
  spent: boolean;
  px: number;
  py: number;
  offx: number;
  offy: number;
  offInit: boolean;
}

interface Frag {
  n: number;
  x: Float32Array;
  y: Float32Array;
  ox: Float32Array;
  oy: Float32Array;
  wn: number;
  w1: number;
  offx: number;
  offy: number;
  nat: number;
  nat0: number;
}

interface Drop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
}

interface Pill {
  x1: number;
  x2: number;
  cy: number;
  r: number;
  left: number;
  top: number;
  w: number;
  h: number;
}

interface Edge {
  x: number;
  y: number;
  nx: number;
  ny: number;
  d: number;
}

const TAU = Math.PI * 2;
const ENGAGE = 110;
const SEG = 18;
const SUB = 3;
const MAXS = SEG * SUB + 1;
// Light from above, a little to the left.
const LX = -0.42;
const LY = -0.91;
// Thin strands lash out first, from farther away; the thick ones only come when you are close.
// w0/w1: width at the root / tip; sp: where it leaves the edge; lAt: launch distance; th: pull it takes to tear.
const DEF = [
  { w0: 4.4, w1: 1.4, sp: -0.12, lAt: 110, th: 58 },
  { w0: 3.0, w1: 1.05, sp: 0.42, lAt: 104, th: 36 },
  { w0: 2.3, w1: 0.9, sp: -0.68, lAt: 96, th: 26 },
  { w0: 5.4, w1: 1.7, sp: 0.16, lAt: 84, th: 86 },
  { w0: 1.9, w1: 0.8, sp: 0.88, lAt: 74, th: 20 },
  { w0: 3.6, w1: 1.25, sp: -0.42, lAt: 64, th: 46 },
  { w0: 2.6, w1: 0.95, sp: 0.68, lAt: 52, th: 31 },
  { w0: 6.2, w1: 1.9, sp: -0.02, lAt: 40, th: 110 },
  { w0: 2.1, w1: 0.85, sp: -0.92, lAt: 30, th: 23 },
  { w0: 4.0, w1: 1.35, sp: 0.3, lAt: 22, th: 70 },
];

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => x * x * (3 - 2 * x);

/** Starts the effect; returns a function that stops it and removes every listener. */
export function startVenom(el: VenomElements, opts: VenomOptions): () => void {
  const { btn, floor, skin, cursor: cur } = el;
  const INK = opts.ink;
  const reduceMotion = opts.reducedMotion;
  const venom = opts.venom && !reduceMotion;
  const sc = skin.getContext('2d')!;
  const g = el.goo.getContext('2d')!;
  const sk = el.silk.getContext('2d')!;
  const fr = el.front.getContext('2d')!;
  const bigCanvases = [el.goo, el.silk, el.front];

  // While the venom holds the cursor, the real one is hidden and a look-alike is drawn where the venom drags it.
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const isMac = /Mac|iPhone|iPad|iPod/.test(nav.platform || '') || nav.userAgentData?.platform === 'macOS';
  cur.innerHTML = isMac
    ? '<svg width="22" height="30" viewBox="0 0 22 30"><path d="M2 2v20.5l4.9-4.7 3.3 7.6 3.6-1.5-3.2-7.4H17.3z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>'
    : '<svg width="16" height="24" viewBox="0 0 16 24"><path d="M1 1v17.5l4.2-4.1 3 7 2.6-1.1-3-6.9h6z" fill="#fff" stroke="#000" stroke-width="1" stroke-linejoin="round"/></svg>';
  cur.classList.toggle('venom-cursor-mac', isMac);
  const HOT = isMac ? 2 : 1;
  const BODY = isMac ? { x: 6, y: 10 } : { x: 4.5, y: 8 };

  const cleanups: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(
    target: Window | Document,
    type: K,
    fn: (e: WindowEventMap[K]) => void,
    o?: AddEventListenerOptions | boolean
  ) => {
    target.addEventListener(type, fn as EventListener, o);
    cleanups.push(() => target.removeEventListener(type, fn as EventListener, o));
  };

  let W = 0;
  let H = 0;
  let dpr = 1;
  let SW = 0;
  let SH = 0;
  function sizeSkin() {
    SW = btn.offsetWidth;
    SH = btn.offsetHeight;
    skin.width = Math.round(SW * dpr);
    skin.height = Math.round(SH * dpr);
    if (reduceMotion) drawSkin(0);
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    if (venom) {
      for (const c of bigCanvases) {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
        c.style.width = `${W}px`;
        c.style.height = `${H}px`;
      }
    }
    sizeSkin();
  }

  /* ---------- pointer (a mouse only) ---------- */
  const ptr = { x: -999, y: -999, present: false, down: false };
  /*
   * When the mouse last really moved, and when the page last scrolled. Scrolling carries the button past a cursor
   * that is standing still; the button answers only once the mouse moves again (aimed, in frame()), so it never
   * tilts, swells or gets caught just because the page scrolled under the cursor.
   */
  let movedAt = -1;
  let scrolledAt = 0;
  if (venom) {
    on(window, 'scroll', () => {
      scrolledAt = performance.now();
    }, { passive: true, capture: true });
    on(window, 'pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      // Browsers may send a move without motion after a scroll; only a real move counts.
      if (e.clientX !== ptr.x || e.clientY !== ptr.y || !ptr.present) movedAt = performance.now();
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.present = true;
      wake();
    }, { passive: true });
    on(window, 'pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      ptr.x = e.clientX;
      ptr.y = e.clientY;
      ptr.down = true;
      ptr.present = true;
    });
    on(window, 'pointerup', () => {
      ptr.down = false;
    });
    on(window, 'pointercancel', () => {
      ptr.down = false;
    });
    on(document, 'pointerout', (e) => {
      if (!e.relatedTarget) ptr.present = false;
    });
    on(window, 'blur', () => {
      ptr.present = false;
      ptr.down = false;
    });
  }

  /* ---------- button geometry (a stadium: a segment with a radius) ---------- */
  function pill(): Pill {
    const r = btn.getBoundingClientRect();
    const rad = r.height / 2;
    return { x1: r.left + rad, x2: r.right - rad, cy: r.top + rad, r: rad, left: r.left, top: r.top, w: r.width, h: r.height };
  }
  function nearest(p: Pill, x: number, y: number): Edge {
    const cx = clamp(x, p.x1, p.x2);
    const dx = x - cx;
    const dy = y - p.cy;
    const d = Math.hypot(dx, dy) || 1e-6;
    const nx = dx / d;
    const ny = dy / d;
    return { x: cx + nx * p.r, y: p.cy + ny * p.r, nx, ny, d: d - p.r };
  }

  /* ---------- the living button: shapes drifting under its skin ---------- */
  const blobs = [0, 1, 2].map(() => ({
    ax: rand(0.32, 0.44), fx: rand(0.16, 0.3), px: rand(0, TAU),
    ay: rand(0.2, 0.32), fy: rand(0.25, 0.45), py: rand(0, TAU),
    r: rand(0.36, 0.52), fr: rand(0.4, 0.8), pr: rand(0, TAU),
    u: 0.5, v: 0.5, rad: 0.4,
  }));
  const ripples: { u: number; v: number; age: number; life: number }[] = [];
  let nextRipple = 2;
  function updateRipples(dt: number) {
    if (reduceMotion) return;
    nextRipple -= dt;
    if (nextRipple <= 0) {
      ripples.push({ u: rand(0.25, 0.75), v: rand(0.45, 0.7), age: 0, life: rand(2.2, 3) });
      nextRipple = rand(3, 5.5);
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].age += dt;
      if (ripples[i].age > ripples[i].life) ripples.splice(i, 1);
    }
  }
  function updateBlobs(t: number, pull: number, pu: number, pv: number) {
    blobs.forEach((b, i) => {
      const u = 0.5 + b.ax * Math.sin(t * b.fx + b.px);
      const v = 0.5 + b.ay * Math.sin(t * b.fy + b.py);
      const k = i === 0 ? pull : pull * 0.45; // they gather where the venom is about to leave
      b.u = lerp(u, pu, k);
      b.v = lerp(v, pv, k);
      b.rad = b.r * (0.85 + 0.15 * Math.sin(t * b.fr + b.pr)) * (1 + 0.2 * k);
    });
  }
  function drawSkin(t: number) {
    if (!SW || !SH) return;
    sc.setTransform(dpr, 0, 0, dpr, 0, 0);
    sc.clearRect(0, 0, SW, SH);
    for (const b of blobs) {
      const x = b.u * SW;
      const y = b.v * SH;
      const r = b.rad * SH;
      let gr = sc.createRadialGradient(x, y + r * 0.4, 0, x, y + r * 0.4, r * 1.15);
      gr.addColorStop(0, 'rgba(0,0,0,0.45)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      sc.fillStyle = gr;
      sc.fillRect(0, 0, SW, SH);
      gr = sc.createRadialGradient(x - r * 0.15, y - r * 0.42, 0, x - r * 0.15, y - r * 0.42, r * 0.85);
      gr.addColorStop(0, 'rgba(200,210,255,0.24)');
      gr.addColorStop(1, 'rgba(200,210,255,0)');
      sc.fillStyle = gr;
      sc.fillRect(0, 0, SW, SH);
      // a sharp wet glint on its crown
      sc.save();
      sc.translate(x - r * 0.12, y - r * 0.5);
      sc.scale(1, 0.32);
      gr = sc.createRadialGradient(0, 0, 0, 0, 0, r * 0.42);
      gr.addColorStop(0, 'rgba(255,255,255,0.4)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      sc.fillStyle = gr;
      sc.beginPath();
      sc.arc(0, 0, r * 0.42, 0, TAU);
      sc.fill();
      sc.restore();
    }
    // now and then a slow ripple spreads across the surface
    for (const rp of ripples) {
      const k = rp.age / rp.life;
      if (k >= 1) continue;
      const R = (0.15 + k * 0.9) * SW * 0.5;
      sc.save();
      sc.translate(rp.u * SW, rp.v * SH);
      sc.scale(1, 0.42);
      sc.strokeStyle = `rgba(255,255,255,${0.16 * Math.sin(Math.PI * k)})`;
      sc.lineWidth = 2.2;
      sc.beginPath();
      sc.arc(0, 0, R, Math.PI * 1.05, Math.PI * 1.95);
      sc.stroke();
      sc.restore();
    }
    // the gloss across the top ripples, and bends where something swells underneath
    sc.save();
    sc.beginPath();
    if ('roundRect' in sc) sc.roundRect(SW * 0.06, 4, SW * 0.88, SH * 0.56, SH * 0.26);
    else (sc as CanvasRenderingContext2D).rect(SW * 0.06, 4, SW * 0.88, SH * 0.56);
    sc.clip();
    sc.beginPath();
    sc.moveTo(0, 0);
    for (let i = 0; i <= 28; i++) {
      const x = (i / 28) * SW;
      let y = SH * 0.42 + Math.sin((x / SW) * TAU * 1.3 - t * 0.9) * 3.2;
      for (const b of blobs) {
        const dx = (x - b.u * SW) / (b.rad * SH);
        y += Math.exp(-dx * dx * 1.6) * (1 - b.v) * 9;
      }
      sc.lineTo(x, y);
    }
    sc.lineTo(SW, 0);
    sc.closePath();
    const lg = sc.createLinearGradient(0, 4, 0, SH * 0.55);
    lg.addColorStop(0, 'rgba(255,255,255,0.28)');
    lg.addColorStop(0.7, 'rgba(255,255,255,0.05)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    sc.fillStyle = lg;
    sc.fill();
    sc.restore();
  }

  /* ---------- tentacles: many separate strands, each a rope of particles ---------- */
  const strands: Strand[] = DEF.map((d) => {
    const leave = d.w0 < 2.5 || Math.random() < 0.3; // some peel off the cursor, the rest tear in the middle
    return {
      ...d,
      leave,
      sn: leave ? 0.9 : rand(0.4, 0.62), // where it thins before it gives
      stiff: 330 - 12 * d.w0 + rand(-20, 20),
      curl: rand(-0.5, 0.5),
      slack: rand(1.02, 1.09),
      phase: rand(0, TAU),
      wAmp: rand(0.7, 1.3),
      wLen: rand(0.8, 1.5),
      wSpd: rand(0.35, 0.75) * (Math.random() < 0.5 ? -1 : 1),
      x: new Float32Array(SEG + 1),
      y: new Float32Array(SEG + 1),
      ox: new Float32Array(SEG + 1),
      oy: new Float32Array(SEG + 1),
      r0x: 0, r0y: 0, r1x: 0, r1y: 0, t0x: 0, t0y: 0, t1x: 0, t1y: 0,
      mode: 'off',
      t: 0, reach: 0, reachV: 0, nat: 0, ext: 0, grip: 0, neck: 0, base: 0,
      spent: false,
      px: 0, py: 0, offx: 0, offy: 0,
      offInit: false,
    };
  });
  const WSUM = strands.reduce((s, st) => s + st.w0, 0);
  const BY_SP = [...strands].sort((u, v) => u.sp - v.sp);
  const BY_W = [...strands].sort((u, v) => u.w0 - v.w0);
  // where on the cursor the strands stick (offsets from its hot spot)
  const PTS = isMac
    ? [[1.2, 3], [1.2, 8], [1.2, 13], [1.2, 18], [4, 6], [7.5, 9.5], [11, 12.5], [4.5, 13.5], [9, 17], [10, 21]]
    : [[1, 2.5], [1, 7], [1, 11], [1, 15], [3.4, 5], [6.3, 8], [9.2, 10.5], [3.8, 11.3], [7, 14.3], [8.4, 17.6]];
  const ord = DEF.map((_, i) => i);
  const key = new Float32Array(DEF.length);
  const frags: Frag[] = [];
  const drops: Drop[] = [];

  function place(st: Strand, x: number, y: number) {
    st.x.fill(x);
    st.y.fill(y);
    st.ox.fill(x);
    st.oy.fill(y);
    st.r0x = st.r1x = st.t0x = st.t1x = x;
    st.r0y = st.r1y = st.t0y = st.t1y = y;
  }
  function ropeLength(st: { x: Float32Array; y: Float32Array }) {
    let len = 0;
    for (let j = 0; j < SEG; j++) len += Math.hypot(st.x[j + 1] - st.x[j], st.y[j + 1] - st.y[j]);
    return len;
  }

  let hPrev = 1 / 240;
  function stepRope(st: Strand, h: number, ratio: number, f: number) {
    const damp = Math.pow(0.07, h);
    const grav = 360 * h * h;
    const free = st.mode === 'recoil';
    st.x[0] = lerp(st.r0x, st.r1x, f);
    st.y[0] = lerp(st.r0y, st.r1y, f);
    st.ox[0] = st.x[0];
    st.oy[0] = st.y[0];
    if (!free) {
      st.ox[SEG] = st.x[SEG];
      st.oy[SEG] = st.y[SEG];
      st.x[SEG] = lerp(st.t0x, st.t1x, f);
      st.y[SEG] = lerp(st.t0y, st.t1y, f);
    }
    const last = free ? SEG : SEG - 1;
    for (let j = 1; j <= last; j++) {
      const vx = (st.x[j] - st.ox[j]) * damp * ratio;
      const vy = (st.y[j] - st.oy[j]) * damp * ratio;
      st.ox[j] = st.x[j];
      st.oy[j] = st.y[j];
      st.x[j] += vx;
      st.y[j] += vy + grav;
    }
    const rest = Math.max(st.nat, 0.5) / SEG;
    for (let it = 0; it < 6; it++) {
      for (let j = 0; j < SEG; j++) {
        const wa = j === 0 ? 0 : 1;
        const wb = j + 1 === SEG && !free ? 0 : 1;
        if (!(wa + wb)) continue;
        const dx = st.x[j + 1] - st.x[j];
        const dy = st.y[j + 1] - st.y[j];
        const d = Math.hypot(dx, dy) || 1e-6;
        const k = (d - rest) / d / (wa + wb);
        st.x[j] += dx * k * wa;
        st.y[j] += dy * k * wa;
        st.x[j + 1] -= dx * k * wb;
        st.y[j + 1] -= dy * k * wb;
      }
    }
  }

  // pulled too far, a strand gives: it peels off the cursor, or tears where it had thinned
  const TX = new Float32Array(SEG + 1);
  const TY = new Float32Array(SEG + 1);
  const TOX = new Float32Array(SEG + 1);
  const TOY = new Float32Array(SEG + 1);
  function tearStrand(st: Strand) {
    st.spent = true;
    const inv = 0.5 / hPrev;
    if (st.leave) {
      st.mode = 'recoil';
      st.neck = 0;
      drops.push({
        x: st.x[SEG], y: st.y[SEG],
        vx: (st.x[SEG] - st.ox[SEG]) * inv * 0.4 + rand(-25, 25), vy: -rand(10, 50),
        r: st.w1 * 0.9 + 0.5, life: rand(0.5, 0.8),
      });
      return;
    }
    const jn = clamp(Math.round(st.sn * SEG), 3, SEG - 3);
    const n = SEG - jn;
    const f: Frag = {
      n,
      x: new Float32Array(n + 1), y: new Float32Array(n + 1), ox: new Float32Array(n + 1), oy: new Float32Array(n + 1),
      wn: (st.w1 + (st.w0 - st.w1) * Math.pow(1 - st.sn, 1.2)) * 0.45,
      w1: st.w1, offx: st.offx, offy: st.offy, nat: 0, nat0: 1,
    };
    for (let j = 0; j <= n; j++) {
      f.x[j] = st.x[jn + j];
      f.y[j] = st.y[jn + j];
      f.ox[j] = st.ox[jn + j];
      f.oy[j] = st.oy[jn + j];
    }
    for (let j = 0; j < n; j++) f.nat += Math.hypot(f.x[j + 1] - f.x[j], f.y[j + 1] - f.y[j]);
    f.nat *= 0.85;
    f.nat0 = f.nat;
    frags.push(f);
    drops.push({ x: st.x[jn], y: st.y[jn], vx: rand(-30, 30), vy: -rand(0, 40), r: f.wn * 0.8 + 0.6, life: rand(0.5, 0.8) });
    // the root end keeps its full resolution as it whips home
    for (let j = 0; j <= SEG; j++) {
      const u = (j / SEG) * jn;
      const i0 = Math.floor(u);
      const i1 = Math.min(jn, i0 + 1);
      const k = u - i0;
      TX[j] = lerp(st.x[i0], st.x[i1], k);
      TY[j] = lerp(st.y[i0], st.y[i1], k);
      TOX[j] = lerp(st.ox[i0], st.ox[i1], k);
      TOY[j] = lerp(st.oy[i0], st.oy[i1], k);
    }
    st.x.set(TX);
    st.y.set(TY);
    st.ox.set(TOX);
    st.oy.set(TOY);
    st.nat = ropeLength(st) * 0.8;
    st.mode = 'recoil';
    st.neck = 0;
  }
  // the loose end left on the cursor shrinks back into a bead and is gone
  function updateFrags(dt: number, C: { x: number; y: number }) {
    for (let i = frags.length - 1; i >= 0; i--) {
      const f = frags[i];
      f.nat = Math.max(0, f.nat * Math.exp(-dt * 6) - dt * 30);
      if (f.nat < 1) {
        frags.splice(i, 1);
        continue;
      }
      const n = clamp(Math.ceil(dt * 240), 1, 12);
      const h = dt / n;
      const damp = Math.pow(0.07, h);
      const grav = 360 * h * h;
      const rest = f.nat / f.n;
      for (let s = 0; s < n; s++) {
        f.x[f.n] = f.ox[f.n] = C.x + f.offx;
        f.y[f.n] = f.oy[f.n] = C.y + f.offy;
        for (let j = 0; j < f.n; j++) {
          const vx = (f.x[j] - f.ox[j]) * damp;
          const vy = (f.y[j] - f.oy[j]) * damp;
          f.ox[j] = f.x[j];
          f.oy[j] = f.y[j];
          f.x[j] += vx;
          f.y[j] += vy + grav;
        }
        for (let it = 0; it < 5; it++) {
          for (let j = 0; j < f.n; j++) {
            const wb = j + 1 === f.n ? 0 : 1;
            const dx = f.x[j + 1] - f.x[j];
            const dy = f.y[j + 1] - f.y[j];
            const d = Math.hypot(dx, dy) || 1e-6;
            const k = (d - rest) / d / (1 + wb);
            f.x[j] += dx * k;
            f.y[j] += dy * k;
            f.x[j + 1] -= dx * k * wb;
            f.y[j + 1] -= dy * k * wb;
          }
        }
      }
    }
  }

  /* ---------- shapes ---------- */
  const sx = new Float32Array(MAXS);
  const sy = new Float32Array(MAXS);
  const sw = new Float32Array(MAXS);
  const gw = new Float32Array(MAXS);
  function sample(X: Float32Array, Y: Float32Array, N: number) {
    let m = 0;
    for (let j = 0; j < N; j++) {
      const a = Math.max(0, j - 1);
      const b = j;
      const c = j + 1;
      const d = Math.min(N, j + 2);
      for (let u = 0; u < SUB; u++) {
        const t = u / SUB;
        const t2 = t * t;
        const t3 = t2 * t;
        sx[m] = 0.5 * (2 * X[b] + (-X[a] + X[c]) * t + (2 * X[a] - 5 * X[b] + 4 * X[c] - X[d]) * t2 + (-X[a] + 3 * X[b] - 3 * X[c] + X[d]) * t3);
        sy[m] = 0.5 * (2 * Y[b] + (-Y[a] + Y[c]) * t + (2 * Y[a] - 5 * Y[b] + 4 * Y[c] - Y[d]) * t2 + (-Y[a] + 3 * Y[b] - 3 * Y[c] + Y[d]) * t3);
        m++;
      }
    }
    sx[m] = X[N];
    sy[m] = Y[N];
    return m + 1;
  }
  // a tapered ribbon through points X,Y with widths Wd; off/scale shift and narrow it toward the light
  function ribbon(
    c: CanvasRenderingContext2D, X: Float32Array, Y: Float32Array, Wd: Float32Array,
    from: number, to: number, n: number, off = 0, scale = 1
  ) {
    c.beginPath();
    let nx = 0;
    let ny = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (let q = from; q <= to; q++) {
        const k = pass === 0 ? q : to + from - q;
        const a = Math.max(0, k - 1);
        const b = Math.min(n - 1, k + 1);
        const tx = X[b] - X[a];
        const ty = Y[b] - Y[a];
        const tl = Math.hypot(tx, ty);
        if (tl > 1e-4) {
          nx = -ty / tl;
          ny = tx / tl;
          if (off && nx * LX + ny * LY < 0) {
            nx = -nx;
            ny = -ny;
          }
        }
        const o = Wd[k] * (off + (pass === 0 ? 0.5 : -0.5) * scale);
        const x = X[k] + nx * o;
        const y = Y[k] + ny * o;
        if (q === from && pass === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
    }
    c.closePath();
    c.fill();
  }

  // state the drawing reads
  let heave = 0;
  let gulpS = -1;
  let strain = 0;
  let amt = 0;

  function shapeStrand(st: Strand, t: number) {
    const m = sample(st.x, st.y, SEG);
    const fEnd = m - 1;
    // a living undulation, drawn rather than simulated so it stays perfectly smooth
    if (st.mode !== 'recoil') {
      const dx = sx[fEnd] - sx[0];
      const dy = sy[fEnd] - sy[0];
      const dl = Math.hypot(dx, dy) || 1;
      const nx = -dy / dl;
      const ny = dx / dl;
      const A = (1.6 + 0.3 * st.w0) * st.wAmp * (1 - 0.6 * strain) * st.ext * Math.min(1, dl / 60);
      for (let k = 1; k < fEnd; k++) {
        const u = k / fEnd;
        const o = A * Math.sin(TAU * (u * st.wLen - t * st.wSpd) + st.phase) * Math.sin(Math.PI * u);
        sx[k] += nx * o;
        sy[k] += ny * o;
      }
    }
    const len = ropeLength(st);
    const thin = st.mode === 'hold' ? clamp(Math.sqrt(Math.max(st.nat, 1) / Math.max(len, 1)), 0.5, 1.05) : 1;
    for (let k = 0; k < m; k++) {
      const s = k / (m - 1);
      let w = (st.w1 + (st.w0 - st.w1) * Math.pow(1 - s, 1.2)) * thin;
      // each draw: a gulp travels down the thicker strands toward the button
      if (st.w0 >= 3.5 && gulpS > -0.2) w *= 1 + 0.32 * Math.exp(-(((s - gulpS) / 0.08) ** 2));
      w *= 1 + 0.08 * heave;
      // stretched near its limit, it thins where it is about to give
      if (st.neck > 0.01) w *= 1 - 0.72 * st.neck * Math.exp(-(((s - st.sn) / 0.09) ** 2));
      sw[k] = Math.max(0.45, w);
    }
    return m;
  }
  // a little liquid fillet where each strand leaves the button
  function gooBase(st: Strand, m: number) {
    let end = 1;
    let acc = 0;
    const cap = Math.min(16, ropeLength(st) * 0.25);
    while (end < m - 1 && acc < cap) {
      acc += Math.hypot(sx[end] - sx[end - 1], sy[end] - sy[end - 1]);
      end++;
    }
    for (let k = 0; k <= end; k++) gw[k] = (st.w0 * 1.1 + 3) * Math.pow(1 - k / end, 1.3) + sw[k];
    g.fillStyle = INK;
    ribbon(g, sx, sy, gw, 0, end, m);
  }
  // body, a soft sheen and glints that slide along it; the thickest get a cool, oily rim
  function drawTentacle(st: Strand, m: number, t: number) {
    sk.fillStyle = INK;
    ribbon(sk, sx, sy, sw, 0, m - 1, m);
    if (st.w0 < 2.9 || st.ext < 0.05) return;
    const e = st.ext;
    sk.fillStyle = `rgba(255,255,255,${0.08 * e})`;
    ribbon(sk, sx, sy, sw, 1, Math.floor(m * 0.85), m, 0.2, 0.3);
    sk.strokeStyle = `rgba(255,255,255,${0.42 * e})`;
    sk.lineWidth = 0.8;
    sk.beginPath();
    let drawing = false;
    for (let k = 2; k < m - 2; k++) {
      const s = k / (m - 1);
      const lit = sw[k] > 2.3 && Math.sin(s * 11 - t * 1.6 + st.phase) > 0.55;
      if (!lit) {
        drawing = false;
        continue;
      }
      const tx = sx[k + 1] - sx[k - 1];
      const ty = sy[k + 1] - sy[k - 1];
      const tl = Math.hypot(tx, ty) || 1;
      let nx = -ty / tl;
      let ny = tx / tl;
      if (nx * LX + ny * LY < 0) {
        nx = -nx;
        ny = -ny;
      }
      const x = sx[k] + nx * sw[k] * 0.25;
      const y = sy[k] + ny * sw[k] * 0.25;
      if (!drawing) {
        sk.moveTo(x, y);
        drawing = true;
      } else sk.lineTo(x, y);
    }
    sk.stroke();
    if (st.w0 < 4.5) return;
    sk.lineWidth = 1;
    for (let k0 = 1; k0 < m - 2; k0 += 4) {
      const k1 = Math.min(m - 2, k0 + 4);
      if (sw[k0] < 2.2) continue;
      const s = k0 / (m - 1);
      // a berry-to-indigo oily sheen, in the brand's colours
      const hue = 245 + 25 * Math.sin(s * 3.2 + t * 0.5 + st.phase);
      sk.strokeStyle = `hsla(${hue.toFixed(0)},55%,72%,${0.24 * e})`;
      sk.beginPath();
      for (let k = k0; k <= k1; k++) {
        const tx = sx[k + 1] - sx[k - 1];
        const ty = sy[k + 1] - sy[k - 1];
        const tl = Math.hypot(tx, ty) || 1;
        let nx = -ty / tl;
        let ny = tx / tl;
        if (nx * LX + ny * LY > 0) {
          nx = -nx;
          ny = -ny;
        }
        const x = sx[k] + nx * sw[k] * 0.4;
        const y = sy[k] + ny * sw[k] * 0.4;
        if (k === k0) sk.moveTo(x, y);
        else sk.lineTo(x, y);
      }
      sk.stroke();
    }
  }
  // the tip: a bead while reaching; once stuck, its end and a small splayed pad sit on top of the cursor
  function drawTip(st: Strand, m: number) {
    if (st.mode === 'recoil') return;
    const ex = sx[m - 1];
    const ey = sy[m - 1];
    if (st.mode === 'reach') {
      sk.fillStyle = INK;
      sk.beginPath();
      sk.arc(ex, ey, st.w1 * 0.8 + 0.6, 0, TAU);
      sk.fill();
      return;
    }
    const gE = smooth(clamp(st.grip, 0, 1));
    const peel = st.leave ? st.neck : 0;
    fr.fillStyle = INK;
    ribbon(fr, sx, sy, sw, m - 4, m - 1, m);
    const ang = Math.atan2(ey - sy[m - 4], ex - sx[m - 4]);
    const R = (st.w1 * 1.15 + 0.8) * (0.7 + 0.4 * gE) * (1 - 0.45 * peel);
    fr.beginPath();
    fr.ellipse(ex, ey, R * 1.3, R * 0.8, ang, 0, TAU);
    fr.fill();
    if (st.w0 >= 3) {
      fr.fillStyle = 'rgba(255,255,255,0.45)';
      fr.beginPath();
      fr.ellipse(ex + LX * R * 0.35, ey + LY * R * 0.35, R * 0.45, R * 0.22, ang, 0, TAU);
      fr.fill();
    }
  }
  function drawFrags() {
    for (const f of frags) {
      const m = sample(f.x, f.y, f.n);
      const life = clamp(f.nat / f.nat0, 0, 1);
      for (let k = 0; k < m; k++) sw[k] = Math.max(0.4, lerp(f.wn, f.w1, Math.pow(k / (m - 1), 0.7)) * (0.55 + 0.45 * life));
      sk.fillStyle = INK;
      ribbon(sk, sx, sy, sw, 0, m - 1, m);
      sk.beginPath();
      sk.arc(sx[0], sy[0], sw[0] * 0.6, 0, TAU);
      sk.fill();
      const R = (f.w1 * 1.15 + 0.8) * (0.5 + 0.6 * life);
      fr.fillStyle = INK;
      fr.beginPath();
      fr.arc(sx[m - 1], sy[m - 1], R, 0, TAU);
      fr.fill();
    }
  }

  /* ---------- state ---------- */
  let state: 'idle' | 'attached' | 'cooldown' = 'idle';
  let stateT = 0;
  let pressAmt = 0;
  let q: { x: number; y: number } | null = null;
  let a: Edge | null = null;
  let pp: Pill | null = null;
  let caught = false;
  let caughtT = 0;
  let reel = 0;
  let lag = 0;
  let tension = 0;
  let pullT = 9;
  let breakCd = 0;
  let consumed = false;
  const fake = { ret: false, retT: 0, x: 0, y: 0, vx: 0, vy: 0 };
  let mpx: number | null = null;
  let mpy = 0;
  let mspeed = 0;
  let prevDist = Infinity;
  const tug = { x: 0, y: 0, vx: 0, vy: 0, s: 1, vs: 0 };
  const tilt = { rx: 0, vrx: 0, ry: 0, vry: 0 };

  function showFake(show: boolean) {
    document.documentElement.classList.toggle('venom-caught', show);
    cur.style.display = show ? 'block' : 'none';
  }
  // strands leave the edge side by side, spread along it (kept on the edge, even round the ends)
  function rootOf(st: Strand) {
    const spread = 8 + 24 * Math.sqrt(amt);
    const e = nearest(pp!, a!.x - a!.ny * st.sp * spread, a!.y + a!.nx * st.sp * spread);
    return { x: e.x - e.nx * 4, y: e.y - e.ny * 4 };
  }
  function releaseAll(quiet: boolean) {
    for (const st of strands) {
      if (st.mode !== 'reach' && st.mode !== 'hold') continue;
      if (!quiet && st.mode === 'hold') {
        tearStrand(st);
        continue;
      }
      st.mode = 'recoil';
      st.spent = true;
      st.neck = 0;
    }
    if (caught) {
      caught = false;
      fake.ret = true;
      fake.retT = 0;
    }
    state = 'cooldown';
    stateT = 0;
  }

  // reeled onto the button: a click anywhere presses it
  let forwarding = false;
  if (venom) {
    on(document, 'click', (e) => {
      if (forwarding || !caught) return;
      if (nearest(pill(), fake.x, fake.y).d < 0) {
        e.preventDefault();
        e.stopPropagation();
        forwarding = true;
        btn.click();
        forwarding = false;
      }
    }, true);
  }

  // The full-screen canvases are only shown while something is drawn on them.
  let bigShown = false;
  function showBig(show: boolean) {
    if (show === bigShown) return;
    bigShown = show;
    for (const c of bigCanvases) c.style.visibility = show ? 'visible' : 'hidden';
    if (!show) {
      for (const c of [g, sk, fr]) {
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, c.canvas.width, c.canvas.height);
      }
    }
  }

  let visible = false;
  let raf = 0;
  let running = false;
  let last = 0;
  /** Where the button leans: the cursor's offset from it, as a share of the screen (-1 to 1). */
  const look = { x: 0, y: 0 };
  function wake() {
    if (running || reduceMotion || !visible) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  /** Nothing attached, returning or falling: the loop may stop once the button is off screen. */
  const settled = () =>
    state === 'idle' && !caught && !fake.ret && !frags.length && !drops.length && strands.every((st) => st.mode === 'off');

  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 20);
    last = now;
    const t = now / 1000;
    stateT += dt;

    const SNAP = clamp(Math.min(W, H) * 0.4, 190, 260);
    const p = pill();
    pp = p;

    if (ptr.present) {
      if (mpx !== null) mspeed = lerp(mspeed, Math.hypot(ptr.x - mpx, ptr.y - mpy) / Math.max(dt, 1e-3), 0.5);
      mpx = ptr.x;
      mpy = ptr.y;
    } else {
      mpx = null;
      mspeed = 0;
    }
    const distM = ptr.present ? nearest(p, ptr.x, ptr.y).d : Infinity;
    if (!isFinite(prevDist)) prevDist = distM;

    // how many strands hold the cursor, and how strongly
    let Kh = 0;
    for (const st of strands) if (st.mode === 'hold') Kh += st.w0;
    const grip = Math.min(1, Kh / 14);
    const hold = 0.62 * Math.sqrt(grip); // the share of your pull the strands soak up; the rest stretches them
    if (caught) {
      caughtT += dt;
      const ph = (caughtT % 1.1) / 1.1;
      heave = 0.5 - 0.5 * Math.cos(TAU * ph);
      gulpS = 1.05 - ph * 1.25;
      // pulling away stretches the strands (the cursor follows only part of the way); coming back eases them
      pullT += dt;
      if (isFinite(distM) && isFinite(prevDist)) {
        const dD = distM - prevDist;
        if (dD > 0) {
          tension += dD;
          lag += dD * hold;
          if (dD > 0.3) pullT = 0;
        } else {
          tension = Math.max(0, tension + dD);
          lag = Math.max(0, lag + dD);
        }
      }
      tension = Math.max(0, tension - dt * 5);
      for (const st of strands) if (st.base > tension) st.base = tension;
      strain = clamp(tension / 100, 0, 1);
      // reeling: a steady draw that swells and eases about once a second; weaker with fewer strands, paused while you pull
      if (pullT > 0.35) reel += dt * (6 + 30 * heave) * Math.pow(grip, 0.7) * (1 - 0.7 * strain);
      const am = nearest(p, ptr.x, ptr.y);
      const gap = Math.hypot(am.x - ptr.x, am.y - ptr.y) || 1;
      const reach = gap + 8;
      lag = Math.min(lag, reach);
      reel = clamp(reel, 0, Math.max(0, reach - lag));
      const O = Math.min(reel + lag, reach);
      consumed = O >= reach - 1;
      const tx = ptr.x + ((am.x - ptr.x) / gap) * O;
      const ty = ptr.y + ((am.y - ptr.y) / gap) * O;
      const k = 110;
      const c = 2 * 0.95 * Math.sqrt(k);
      fake.vx += (k * (tx - fake.x) - c * fake.vx) * dt;
      fake.x += fake.vx * dt;
      fake.vy += (k * (ty - fake.y) - c * fake.vy) * dt;
      fake.y += fake.vy * dt;
    } else {
      heave = 0;
      gulpS = -1;
      strain = 0;
      consumed = false;
      tension = 0;
      lag = 0;
    }
    // let go: the cursor glides back to where the mouse really is
    if (fake.ret) {
      fake.retT += dt;
      const k = 300;
      const c = 2 * 0.9 * Math.sqrt(k);
      fake.vx += (k * (ptr.x - fake.x) - c * fake.vx) * dt;
      fake.x += fake.vx * dt;
      fake.vy += (k * (ptr.y - fake.y) - c * fake.vy) * dt;
      fake.y += fake.vy * dt;
      if ((Math.hypot(ptr.x - fake.x, ptr.y - fake.y) < 0.8 && Math.hypot(fake.vx, fake.vy) < 30) || fake.retT > 0.6 || !ptr.present) {
        fake.ret = false;
        showFake(false);
      }
    }
    const fakeOn = caught || fake.ret;
    const C = fakeOn ? { x: fake.x, y: fake.y } : { x: ptr.x, y: ptr.y };
    if (fakeOn) cur.style.transform = `translate(${(C.x - HOT).toFixed(2)}px, ${(C.y - HOT).toFixed(2)}px)`;
    const G = { x: C.x + BODY.x, y: C.y + BODY.y };

    // the anchor slides smoothly over the button's edge toward the cursor
    if (ptr.present) {
      const raw = nearest(p, G.x, G.y);
      const qx = raw.x + raw.nx * 30;
      const qy = raw.y + raw.ny * 30;
      if (!q) q = { x: qx, y: qy };
      const k = Math.min(1, dt * 12);
      q.x += (qx - q.x) * k;
      q.y += (qy - q.y) * k;
    }
    if (q) a = nearest(p, q.x, q.y);

    const over = distM < 3;
    // The mouse has moved since the page last scrolled (see movedAt). Until it does, the button stays put.
    const aimed = movedAt > scrolledAt;
    breakCd -= dt;
    if (venom && state === 'idle' && ptr.present && aimed && !over && distM < ENGAGE && a) {
      state = 'attached';
      stateT = 0;
    }
    if (state === 'attached') {
      if (!ptr.present) {
        releaseAll(true);
        fake.ret = false;
        showFake(false);
      } else if (over) releaseAll(true);
      else {
        // the closer the cursor comes, the more strands lash out for it
        const dL = caught ? nearest(p, G.x, G.y).d : distM;
        let nNew = 0;
        for (const st of strands) {
          if (st.mode !== 'off' || st.spent || dL > st.lAt || (caught && pullT < 0.6)) continue;
          const r = rootOf(st);
          place(st, r.x, r.y);
          st.mode = 'reach';
          st.reach = 0;
          st.reachV = 0;
          st.t = -0.045 * nNew++;
          st.grip = 0;
          st.neck = 0;
          st.ext = 0;
          st.offInit = false;
        }
        if (!caught) {
          if (distM > SNAP) releaseAll(false);
          else if (strands.some((st) => st.mode === 'hold')) {
            caught = true;
            caughtT = 0;
            reel = 0;
            tension = 0;
            lag = 0;
            pullT = 9;
            for (const st of strands) st.base = 0;
            fake.x = ptr.x;
            fake.y = ptr.y;
            fake.vx = fake.vy = 0;
            fake.ret = false;
            showFake(true);
          }
        } else {
          // pulled on, the strands give way one by one, thinnest first
          let tore = false;
          for (const st of BY_W) {
            if (st.mode !== 'hold') continue;
            const load = (tension - st.base) / st.th;
            st.neck += (smooth(clamp((load - 0.65) / 0.35, 0, 1)) - st.neck) * Math.min(1, dt * 12);
            if (load >= 1 && breakCd <= 0 && !tore) {
              lag *= 1 - (0.5 * st.w0) / Math.max(Kh, st.w0);
              tearStrand(st);
              tore = true;
              breakCd = mspeed > 2500 ? 0.03 : 0.06;
            }
          }
          if (!strands.some((st) => st.mode === 'hold') || distM > SNAP * 1.8) releaseAll(false);
        }
      }
    } else if (state === 'cooldown' && stateT > 0.3 && !fake.ret && strands.every((st) => st.mode === 'off')) {
      state = 'idle';
      stateT = 0;
      for (const st of strands) st.spent = false;
    }

    // where each strand's ends should be this frame
    let wOut = 0;
    const anyOut = strands.some((st) => st.mode !== 'off');
    if (a && anyOut) {
      // neighbours on the button hold neighbouring points of the cursor, so the strands never cross
      const ux = a.x - G.x;
      const uy = a.y - G.y;
      const ul = Math.hypot(ux, uy) || 1;
      const vx = -uy / ul;
      const vy = ux / ul;
      for (let i = 0; i < PTS.length; i++) key[i] = PTS[i][0] * vx + PTS[i][1] * vy;
      ord.sort((i, j) => key[j] - key[i]);
      BY_SP.forEach((st, i) => {
        st.px = PTS[ord[i]][0];
        st.py = PTS[ord[i]][1];
      });
    }
    for (const st of strands) {
      if (st.mode === 'off' || !a) continue;
      const r = rootOf(st);
      st.r0x = st.r1x;
      st.r0y = st.r1y;
      st.r1x = r.x;
      st.r1y = r.y;
      st.t0x = st.t1x;
      st.t0y = st.t1y;
      if (!st.offInit) {
        st.offx = st.px;
        st.offy = st.py;
        st.offInit = true;
      }
      const ko = Math.min(1, dt * 10);
      st.offx += (st.px - st.offx) * ko;
      st.offy += (st.py - st.offy) * ko;
      const ex = C.x + st.offx;
      const ey = C.y + st.offy;
      const dx = ex - r.x;
      const dy = ey - r.y;
      const d = Math.hypot(dx, dy) || 1;
      if (st.mode === 'reach') {
        st.t += dt;
        if (st.t > 0) {
          const c = 2 * 0.62 * Math.sqrt(st.stiff);
          st.reachV += (st.stiff * (1 - st.reach) - c * st.reachV) * dt;
          st.reach += st.reachV * dt;
        }
        const rr = clamp(st.reach, 0, 1.08);
        const arc = Math.sin(Math.PI * clamp(rr, 0, 1)) * st.curl * Math.min(d * 0.3, 40);
        st.t1x = r.x + dx * rr - (dy / d) * arc;
        st.t1y = r.y + dy * rr + (dx / d) * arc;
        st.nat = Math.hypot(st.t1x - r.x, st.t1y - r.y) * 1.02 + 1;
        st.ext = clamp(st.reach * 1.3, 0, 1);
        if (st.t > 0.15 && Math.abs(st.reach - 1) < 0.04 && Math.abs(st.reachV) < 1.5) {
          st.mode = 'hold';
          st.base = tension;
        }
      } else if (st.mode === 'hold') {
        st.t1x = ex;
        st.t1y = ey;
        st.grip = Math.min(1, st.grip + dt / 0.2);
        const want = d * (st.slack - 0.06 * heave);
        st.nat += (want - st.nat) * Math.min(1, dt * 2.5);
        st.ext = 1;
      } else {
        st.grip = Math.max(0, st.grip - dt / 0.12);
        st.nat = Math.max(0, st.nat * Math.exp(-dt * 5) - dt * 50);
        st.ext = clamp(st.nat / 50, 0, 1);
        if (st.nat < 1.5) {
          st.mode = 'off';
          st.ext = 0;
          continue;
        }
      }
      wOut += st.w0 * st.ext;
    }
    amt += (clamp((wOut / WSUM) * 1.6, 0, 1) - amt) * Math.min(1, dt * 10);
    updateFrags(dt, C);

    // physics: substeps sized to this frame, so it moves the same at 60, 120 or 144 Hz
    const n = clamp(Math.ceil(dt / (1 / 240)), 1, 12);
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      const ratio = i === 0 ? h / hPrev : 1;
      for (const st of strands) if (st.mode !== 'off') stepRope(st, h, ratio, (i + 1) / n);
    }
    hPrev = h;

    // button: drawn toward the cursor by the strain and each draw, 3D tilt and a gentle float
    pressAmt += ((ptr.down ? 1 : 0) - pressAmt) * Math.min(1, dt * 20);
    const pull = state === 'attached' && a ? (2 + 8 * strain + 3 * heave) * amt : 0;
    const tgx = a ? a.nx * pull : 0;
    const tgy = a ? a.ny * pull : 0;
    const hovered = over && (aimed || state !== 'idle');
    const tgs = consumed ? 1.05 + heave * 0.02 : (hovered ? 1.04 : 1) * (ptr.down && hovered ? 0.95 : 1);
    tug.vx += (220 * (tgx - tug.x) - 13 * tug.vx) * dt;
    tug.x += tug.vx * dt;
    tug.vy += (220 * (tgy - tug.y) - 13 * tug.vy) * dt;
    tug.y += tug.vy * dt;
    tug.vs += (380 * (tgs - tug.s) - 18 * tug.vs) * dt;
    tug.s += tug.vs * dt;
    const cxB = (p.x1 + p.x2) / 2;
    const lookX = ptr.present ? C.x : cxB;
    const lookY = ptr.present ? C.y : p.cy;
    // Lean toward the cursor, but hold the lean while the page scrolls under a still mouse.
    if (!ptr.present || aimed || fakeOn || state !== 'idle') {
      look.x = clamp((lookX - cxB) / (W * 0.45), -1, 1);
      look.y = clamp((lookY - p.cy) / (H * 0.45), -1, 1);
    }
    const ndx = look.x;
    const ndy = look.y;
    const trx = -ndy * 8 + pressAmt * 6;
    const try_ = ndx * 11;
    tilt.vrx += (60 * (trx - tilt.rx) - 11 * tilt.vrx) * dt;
    tilt.rx += tilt.vrx * dt;
    tilt.vry += (60 * (try_ - tilt.ry) - 11 * tilt.vry) * dt;
    tilt.ry += tilt.vry * dt;
    const fy = Math.sin(t * 1.6) * 3 * (1 - amt);
    btn.style.setProperty('--rx', `${tilt.rx.toFixed(2)}deg`);
    btn.style.setProperty('--ry', `${tilt.ry.toFixed(2)}deg`);
    btn.style.setProperty('--gx', `${(tilt.ry * 0.6).toFixed(2)}px`);
    btn.style.setProperty('--tx', `${tug.x.toFixed(2)}px`);
    btn.style.setProperty('--ty', `${(tug.y + fy).toFixed(2)}px`);
    btn.style.setProperty('--s', tug.s.toFixed(4));
    floor.style.setProperty('--fs', (1 + fy * 0.03).toFixed(3));
    floor.style.setProperty('--fo', (0.85 + fy * 0.04).toFixed(3));

    /* ---------- the living surface ---------- */
    let antic = 0;
    if (venom && state === 'idle' && ptr.present && aimed && distM > 0 && a) antic = clamp(1 - (distM - ENGAGE) / 90, 0, 1);
    let pu = 0.5;
    let pv = 0.5;
    if (a) {
      pu = clamp((a.x - a.nx * 0.18 * p.h - p.left) / p.w, 0.08, 0.92);
      pv = clamp((a.y - a.ny * 0.18 * p.h - p.top) / p.h, 0.15, 0.85);
    }
    updateRipples(dt);
    updateBlobs(t, Math.max(antic, amt * 0.7), pu, pv);
    drawSkin(t);

    /* ---------- draw the venom (only while there is some) ---------- */
    const b0 = blobs[0];
    const e0 = nearest(p, p.left + b0.u * p.w, p.top + b0.v * p.h);
    const prot = smooth(clamp(1 - -e0.d / (b0.rad * p.h * 0.9), 0, 1)) * antic;
    const active = venom && (anyOut || frags.length > 0 || drops.length > 0 || prot > 0.02);
    showBig(active);
    if (active) {
      for (const c of [g, sk, fr]) {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.clearRect(0, 0, W, H);
        c.fillStyle = INK;
        c.lineCap = 'round';
        c.lineJoin = 'round';
      }

      // the button's outline in the goo layer (hidden behind the real button) gives the venom and the bulges a liquid
      // join (inset, so the tilted button's corners never show it)
      g.beginPath();
      g.moveTo(p.x1, p.cy - p.r + 7);
      g.lineTo(p.x2, p.cy - p.r + 7);
      g.arc(p.x2, p.cy, p.r - 7, -Math.PI / 2, Math.PI / 2);
      g.lineTo(p.x1, p.cy + p.r - 7);
      g.arc(p.x1, p.cy, p.r - 7, Math.PI / 2, Math.PI * 1.5);
      g.fill();

      // something under the skin pushes the edge out as it passes
      if (prot > 0.02) {
        // a broad, shallow swelling of the edge rather than a bead
        const R = 15 + 9 * prot;
        const out = prot * 6.5 - R;
        const ccx = e0.x + e0.nx * out;
        const ccy = e0.y + e0.ny * out;
        g.beginPath();
        g.arc(ccx, ccy, R, 0, TAU);
        g.fill();
        if (prot > 0.25) {
          let mid = Math.atan2(e0.ny, e0.nx);
          let diff = -Math.PI / 2 - mid;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          mid += clamp(diff, -0.8, 0.8);
          sk.strokeStyle = `rgba(255,255,255,${0.3 * prot})`;
          sk.lineWidth = 1.3;
          sk.beginPath();
          sk.arc(ccx, ccy, R * 0.72, mid - 0.45, mid + 0.45);
          sk.stroke();
        }
      }

      if (a && anyOut) {
        // a low pool along the edge where the strands come out
        for (const st of strands) {
          if (st.mode === 'off') continue;
          const R = (st.w0 * 0.5 + 3.5) * st.ext * (1 + 0.1 * heave);
          g.beginPath();
          g.arc(st.x[0], st.y[0], R, 0, TAU);
          g.fill();
        }
        // thin strands first, the thick ones over them
        for (const st of BY_W) {
          if (st.mode === 'off') continue;
          const m = shapeStrand(st, t);
          gooBase(st, m);
          drawTentacle(st, m, t);
          drawTip(st, m);
        }
      }
      drawFrags();

      g.fillStyle = INK;
      for (let k = drops.length - 1; k >= 0; k--) {
        const d = drops[k];
        d.vy += 1100 * dt;
        d.vx *= Math.pow(0.3, dt);
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.life -= dt;
        if (d.life <= 0 || d.y > H + 20) {
          drops.splice(k, 1);
          continue;
        }
        const r = d.r * clamp(d.life / 0.35, 0, 1);
        g.beginPath();
        g.ellipse(d.x, d.y, r, r * (1 + Math.min(0.5, Math.abs(d.vy) / 1500)), Math.atan2(d.vy, d.vx) - Math.PI / 2, 0, TAU);
        g.fill();
      }
    }

    prevDist = distM;
    if (!visible && settled()) {
      running = false;
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  resize();
  on(window, 'resize', resize);
  const skinObserver = new ResizeObserver(sizeSkin);
  skinObserver.observe(btn);
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    },
    { rootMargin: '200px 0px' }
  );
  io.observe(btn);
  if (reduceMotion) drawSkin(0);

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    io.disconnect();
    skinObserver.disconnect();
    for (const off of cleanups) off();
    document.documentElement.classList.remove('venom-caught');
  };
}
