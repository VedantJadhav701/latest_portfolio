// Generates the colour field behind the hero name, then quantises it to
// 16, 8, 4, 2 and 1 bits per pixel. Run: node scripts/make-field.mjs
import sharp from 'sharp';

const W = 400, H = 220;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// Paithani silk: indigo, peacock, leaf, gold, magenta.
const RAMP = ['#14246b', '#005f86', '#00807a', '#2f8f4e', '#d99a00', '#e0651a', '#c8105c', '#7a0f5e', '#14246b'].map(hex);

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y);
  const f = (t) => t * t * (3 - 2 * t);
  const u = f(x - xi), v = f(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y) => {
  let s = 0, a = 0.5;
  for (let i = 0; i < 4; i++) { s += a * noise(x, y); x = x * 2 + 17; y = y * 2 + 9; a /= 2; }
  return s;
};
const ramp = (t) => {
  t = (((t % 1) + 1) % 1) * (RAMP.length - 1);
  const i = Math.floor(t), k = t - i;
  const e = k < 0.5 ? 8 * k ** 4 : 1 - 8 * (1 - k) ** 4; // firm edges, like dyed thread
  return RAMP[i].map((c, j) => c + (RAMP[i + 1][j] - c) * e);
};

const px = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const u = x / 90, v = y / 90;
  const qx = fbm(u, v), qy = fbm(u + 5.2, v + 1.3);
  const t = fbm(u + 2.6 * qx, v + 2.6 * qy);
  px.push(ramp(t * 2.1 + u * 0.12));
}

const dist = (a, b) => (a[0] - b[0]) ** 2 * 0.3 + (a[1] - b[1]) ** 2 * 0.59 + (a[2] - b[2]) ** 2 * 0.11;
const nearest = (p, pal) => pal.reduce((m, c) => (dist(p, c) < dist(p, m) ? c : m));
const kmeans = (k) => {
  let c = Array.from({ length: k }, (_, i) => px[Math.floor(((i + 0.5) / k) * px.length)]);
  for (let it = 0; it < 8; it++) {
    const s = c.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < px.length; i += 5) {
      const j = c.indexOf(nearest(px[i], c));
      px[i].forEach((v, n) => (s[j][n] += v)); s[j][3]++;
    }
    c = c.map((o, j) => (s[j][3] ? s[j].slice(0, 3).map((v) => v / s[j][3]) : o));
  }
  return c.map((v) => v.map(Math.round));
};

const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bayer = (i) => (B[(Math.floor(i / W) % 4) * 4 + (i % W) % 4] + 0.5) / 16 - 0.5;
const save = (data, name) =>
  sharp(Buffer.from(data.flat().map((v) => Math.max(0, Math.min(255, Math.round(v))))), { raw: { width: W, height: H, channels: 3 } })
    .png({ palette: name !== '16', compressionLevel: 9 }).toFile(`public/field/${name}.png`);

const lum = (p) => p[0] * 0.3 + p[1] * 0.59 + p[2] * 0.11;
const INDIGO = hex('#14246b'), MAGENTA = hex('#d3125f');
const FOUR = ['#14246b', '#00807a', '#d99a00', '#c8105c'].map(hex);
const p16 = kmeans(16), p256 = kmeans(256);

await Promise.all([
  save(px.map(([r, g, b]) => [r & 248, g & 252, b & 248]), '16'),
  save(px.map((p) => nearest(p, p256)), '8'),
  save(px.map((p, i) => nearest(p.map((v) => v + bayer(i) * 44), p16)), '4'),
  save(px.map((p, i) => nearest(p.map((v) => v + bayer(i) * 110), FOUR)), '2'),
  save(px.map((p, i) => ((lum(p) - 38) / 110 + bayer(i) > 0.5 ? MAGENTA : INDIGO)), '1'),
]);
