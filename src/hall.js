/** A round room with a dome, covered in small pieces of mirror. Metres. z is up and the middle of the floor is 0, 0, 0. */
export const ROOM = 2.2, SPRING = 2.3, RISE = 1.45, FOOT = 1.35, PIECE = 0.05, TURN = 16;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
// the shape of the wall from the top of the dome down: distance along it, distance from the middle, height, and which way it faces
const line = []; { let s = 0, last = null; for (let k = 0; k <= 400; k++) { const a = k / 400 * Math.PI / 2, r = ROOM * Math.sin(a), z = SPRING + RISE * Math.cos(a); if (last) s += Math.hypot(r - last[0], z - last[1]); last = [r, z]; const n = Math.hypot(r / ROOM ** 2, (z - SPRING) / RISE ** 2); line.push([s, r, z, -r / ROOM ** 2 / n, -(z - SPRING) / RISE ** 2 / n]); } }
export const DOME = line.at(-1)[0], ALL = DOME + SPRING - FOOT; line.push([ALL, ROOM, FOOT, -1, 0]);
/** The place s metres down from the top, turned by angle a: where it is, which way it faces in, and the two directions along the wall. */
export function wall(s, a) { let i = 1; while (i < line.length - 1 && line[i][0] < s) i++; const p = line[i - 1], q = line[i], f = Math.max(0, Math.min(1, (s - p[0]) / (q[0] - p[0]))), m = (k) => p[k] + (q[k] - p[k]) * f, c = Math.cos(a), d = Math.sin(a), l = Math.hypot(m(3), m(4)), nr = m(3) / l, nz = m(4) / l; return { at: [m(1) * c, m(1) * d, m(2)], n: [nr * c, nr * d, nz], x: [-d, c, 0], y: [nz * c, nz * d, -nr], r: m(1) }; }
const ring = (n, f, from = 0) => Array.from({ length: n }, (_, k) => f(from + k / n * Math.PI * 2)), round = (r, n = 14) => ring(n, (a) => [r * Math.cos(a), r * Math.sin(a)]), petal = (w, h) => Array.from({ length: 20 }, (_, i) => { const up = i <= 10, t = (up ? i : 20 - i) / 5 - 1; return [(up ? w : -w) * (1 - Math.abs(t) ** 1.7), h * t]; }), diamond = (w, h) => [[0, -h], [w, 0], [0, h], [-w, 0]], star = (r) => ring(16, (a) => { const k = Math.round(a / Math.PI * 8) % 2 ? 0.62 : 1; return [r * k * Math.cos(a), r * k * Math.sin(a)]; });
const CLEAR = 0, GOLD = 1, RUBY = 2, GREEN = 3;
function luck(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
/** Every piece of glass: its place, its outline, the colour of its foil and how crooked the mason set it. */
export function pieces() {
  const out = [], bands = [], chance = luck(7), wonky = () => (chance() + chance() + chance() - 1.5) * 0.13;
  const add = (s, a, shape, foil = CLEAR, dx = 0, dy = 0, spin = 0) => { const w = wall(s, a), c = Math.cos(spin), d = Math.sin(spin), at = w.at.map((v, i) => v + w.x[i] * dx + w.y[i] * dy); out.push({ at, n: w.n, x: w.x, y: w.y, shape: shape.map(([p, q]) => [p * c - q * d, p * d + q * c]), foil, tilt: [wonky(), wonky()], s }); };
  const row = (s, pitch, shape, foil, shift = 0, dy = 0) => { const n = Math.max(1, Math.round(wall(s, 0).r * 2 * Math.PI / pitch / TURN)) * TURN; for (let k = 0; k < n; k++) add(s, (k + shift) / n * Math.PI * 2, shape, typeof foil === 'function' ? foil(k) : foil, 0, dy); return n; };
  const flower = (s, a, size) => { add(s, a, round(size * 0.2), RUBY); for (let k = 0; k < 8; k++) { const t = k / 8 * Math.PI * 2; add(s, a, petal(size * 0.17, size * 0.29), k % 2 ? GOLD : CLEAR, -Math.sin(t) * size * 0.56, Math.cos(t) * size * 0.56, t); } for (let k = 0; k < 8; k++) { const t = (k + 0.5) / 8 * Math.PI * 2; add(s, a, round(size * 0.075), GREEN, -Math.sin(t) * size * 0.8, Math.cos(t) * size * 0.8); } };
  add(0.0001, 0, round(0.075, 20), RUBY); for (let k = 0; k < 16; k++) add(0.145, k / 16 * Math.PI * 2, petal(0.021, 0.055), k % 2 ? GOLD : CLEAR); row(0.235, 0.05, round(0.017), GREEN); bands.push(0.27); let s = 0.27, k = 0;
  while (s < ALL - 0.12) { const kind = k++ % 4, room = ALL - s;
    if (kind === 0) { row(s + 0.075, 0.072, petal(0.027, 0.058), (i) => (i % 2 ? CLEAR : GOLD)); row(s + 0.03, 0.072, round(0.011), GREEN, 0.5); s += 0.15; }
    else if (kind === 1) { row(s + 0.04, 0.062, diamond(0.025, 0.029), CLEAR); row(s + 0.04 + 0.031, 0.062, diamond(0.02, 0.022), (i) => (i % 2 ? RUBY : CLEAR), 0.5); row(s + 0.04 + 0.062, 0.062, diamond(0.025, 0.029), CLEAR); s += 0.145; }
    else if (kind === 2 && room > 0.4) { const size = 0.15, n = Math.max(1, Math.round(wall(s + 0.17, 0).r * 2 * Math.PI / 0.37 / 8)) * 8; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 0.5) / n * Math.PI * 2; flower(s + 0.17, a, size); add(s + 0.17, b, petal(0.024, 0.075), CLEAR); add(s + 0.065, b, round(0.024), GOLD); add(s + 0.275, b, round(0.024), GOLD); for (const q of [-1, 1]) for (const e of [-1, 1]) add(s + 0.17, b, petal(0.013, 0.032), GREEN, q * 0.04, e * 0.075, -q * e * 0.7); } s += 0.34; }
    else { row(s + 0.04, 0.056, star(0.024), (i) => (i % 4 ? CLEAR : GOLD)); s += 0.08; }
    bands.push(s); }
  return { glass: out, bands };
}
/** The radius of the ball a piece was cut from, if a piece 5 cm across bulges by this many millimetres. */
export const ball = (bulge) => (bulge <= 0 ? Infinity : (PIECE ** 2 / 4 + (bulge / 1000) ** 2) / (2 * bulge / 1000));
export const inside = (shape, x, y) => { let on = false; for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) { const [a, b] = shape[i], [c, d] = shape[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) on = !on; } return on; };
/** Where on this piece the flame shows, as x and y from its middle, or null. The glass has to face halfway between the eye and the flame. */
export function glint(g, eye, flame, bend) {
  const [ax, ay, az] = g.at, [ux, uy, uz] = g.x, [vx, vy, vz] = g.y, [nx, ny, nz] = g.n, [tx, ty] = g.tilt, [ex, ey, ez] = eye, [fx, fy, fz] = flame; let X = 0, Y = 0;
  let ahead = true; const need = (x, y) => { const px = ax + ux * x + vx * y, py = ay + uy * x + vy * y, pz = az + uz * x + vz * y; let a = ex - px, b = ey - py, c = ez - pz, l = 1 / Math.sqrt(a * a + b * b + c * c), hx = a * l, hy = b * l, hz = c * l; a = fx - px; b = fy - py; c = fz - pz; l = 1 / Math.sqrt(a * a + b * b + c * c); hx += a * l; hy += b * l; hz += c * l; const face = hx * nx + hy * ny + hz * nz, n = 1 / face; ahead = face > 0; X = (hx * ux + hy * uy + hz * uz) * n - tx - x * bend; Y = (hx * vx + hy * vy + hz * vz) * n - ty - y * bend; };
  let x = 0, y = 0; const e = 1e-4; for (let k = 0; k < 4; k++) { need(x, y); const p = X, r = Y; if (k > 1 && Math.abs(p) + Math.abs(r) < 1e-9) break; need(x + e, y); const a = (X - p) / e, c = (Y - r) / e; need(x, y + e); const b = (X - p) / e, d = (Y - r) / e, q = a * d - b * c; if (Math.abs(q) < 1e-9) return null; x -= (p * d - r * b) / q; y -= (r * a - p * c) / q; if (!(Math.abs(x) < 0.4 && Math.abs(y) < 0.4)) return null; if (k && Math.abs(x) + Math.abs(y) > 0.2) return null; }
  if (!inside(g.shape, x, y)) return null; need(x, y); return ahead && Math.abs(X) + Math.abs(Y) < 1e-4 ? [x, y] : null;
}
/** The same, for a flame as tall as a real one. In nearly flat glass you may see only its tip or its foot. */
export function shows(g, eye, flame, bend) { const at = glint(g, eye, flame, bend); if (at || bend > 4) return at; for (const d of [0.011, 0.022, -0.009]) { const p = glint(g, eye, [flame[0], flame[1], flame[2] + d], bend); if (p) return p; } return null; }
/** The pieces that might show the flame, found quickly. The rest are turned so far off that no spot on them could. */
export function sorter(glass) {
  const d = new Float64Array(glass.length * 14); glass.forEach((g, i) => d.set([...g.at, ...g.x, ...g.y, ...g.n, ...g.tilt], i * 14));
  return (eye, flame, bend) => { const out = [], most = 0.12 * (bend + 2), [ex, ey, ez] = eye, [fx, fy, fz] = flame; for (let i = 0, k = 0; k < glass.length; k++, i += 14) { let a = ex - d[i], b = ey - d[i + 1], c = ez - d[i + 2], l = 1 / Math.sqrt(a * a + b * b + c * c), x = a * l, y = b * l, z = c * l; a = fx - d[i]; b = fy - d[i + 1]; c = fz - d[i + 2]; l = 1 / Math.sqrt(a * a + b * b + c * c); x += a * l; y += b * l; z += c * l; const n = x * d[i + 9] + y * d[i + 10] + z * d[i + 11]; if (Math.abs(x * d[i + 3] + y * d[i + 4] + z * d[i + 5] - d[i + 12] * n) + Math.abs(x * d[i + 6] + y * d[i + 7] + z * d[i + 8] - d[i + 13] * n) <= most * n) out.push(glass[k]); } return out; };
}
/** Which way the glass faces at x, y. */
export function faces(g, x, y, bend) { const p = g.tilt[0] + x * bend, q = g.tilt[1] + y * bend; return unit(g.n.map((v, i) => v + g.x[i] * p + g.y[i] * q)); }
export const place = (g, [x, y]) => g.at.map((v, i) => v + g.x[i] * x + g.y[i] * y);
