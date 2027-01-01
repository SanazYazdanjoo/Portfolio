// Draws the "untangle" line above Core expertise on the homepage and writes
// src/components/untangleLine.paths.js. Run: node scripts/generate-untangle-line.mjs
//
// An original drawing: the points below are placed by hand. Every stroke
// becomes a FILLED ribbon whose width breathes between about 0.8 and 1.9px,
// the same nib as the rule-* hairlines and the SketchTrail, plus its
// centreline, which the component uses as a mask to draw the ink on.
import { writeFileSync } from "node:fs";

const f = (n) => String(Math.round(n * 10) / 10);

// Centripetal Catmull-Rom through the points, sampled every ~3px.
function spline(pts) {
  const p = [pts[0], ...pts, pts[pts.length - 1]];
  const out = [];
  for (let i = 1; i < p.length - 2; i += 1) {
    const [a, b, c, d] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
    const k = (u, v) => Math.max(Math.hypot(v[0] - u[0], v[1] - u[1]) ** 0.5, 1e-3);
    const [t1, t2, t3] = [k(a, b), k(b, c), k(c, d)];
    const m1 = [0, 1].map((j) => c[j] - b[j] + t2 * ((b[j] - a[j]) / t1 - (c[j] - a[j]) / (t1 + t2)));
    const m2 = [0, 1].map((j) => c[j] - b[j] + t2 * ((d[j] - c[j]) / t3 - (d[j] - b[j]) / (t2 + t3)));
    const n = Math.max(2, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 3));
    for (let s = 0; s < n; s += 1) {
      const t = s / n, t_2 = t * t, t_3 = t_2 * t;
      out.push([0, 1].map((j) => (2 * t_3 - 3 * t_2 + 1) * b[j] + (t_3 - 2 * t_2 + t) * m1[j]
        + (-2 * t_3 + 3 * t_2) * c[j] + (t_3 - t_2) * m2[j]));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

const quad = (a) => {
  let d = "";
  for (let i = 1; i < a.length - 1; i += 1) {
    d += `Q${f(a[i][0])} ${f(a[i][1])} ${f((a[i][0] + a[i + 1][0]) / 2)} ${f((a[i][1] + a[i + 1][1]) / 2)}`;
  }
  return `${d}L${f(a[a.length - 1][0])} ${f(a[a.length - 1][1])}`;
};

function stroke(pts, seed, weight = 1) {
  const c = spline(pts);
  const L = [], R = [];
  let s = 0;
  c.forEach((q, i) => {
    const a = c[Math.max(i - 1, 0)], b = c[Math.min(i + 1, c.length - 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    if (i) s += Math.hypot(q[0] - a[0], q[1] - a[1]);
    const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
    // heavier on the way down, lighter on the way up, plus a slow drift
    const w = 1.35 + 0.28 * ((b[1] - a[1]) / len) + 0.2 * Math.sin(s / 41 + seed) + 0.12 * Math.sin(s / 13 + seed * 2.3);
    const end = Math.min(1, 0.45 + Math.min(i, c.length - 1 - i) / 5);
    // the hand is never quite steady
    const wob = 0.35 * Math.sin(s / 19 + seed * 1.7) + 0.2 * Math.sin(s / 7.3 + seed);
    const h = (w * weight * end) / 2;
    L.push([q[0] + nx * (wob + h), q[1] + ny * (wob + h)]);
    R.push([q[0] + nx * (wob - h), q[1] + ny * (wob - h)]);
  });
  const back = R.reverse();
  return {
    ink: `M${f(L[0][0])} ${f(L[0][1])}${quad(L)}L${f(back[0][0])} ${f(back[0][1])}${quad(back)}Z`,
    line: `M${f(c[0][0])} ${f(c[0][1])}${quad(c)}`,
  };
}

// A sheet of paper with a folded corner and two lines of writing.
function sheet(x, y, deg, seed, k = 1) {
  const r = (deg * Math.PI) / 180;
  const at = ([u, v]) => [x + k * (u * Math.cos(r) - v * Math.sin(r)), y + k * (u * Math.sin(r) + v * Math.cos(r))];
  // doubled points keep the corners sharp
  const go = (pts, s, w) => stroke(pts.map(at), s, w);
  return [
    go([[21, 0], [10, .4], [0, -.3], [0, -.3], [.5, 20], [-.2, 41], [-.2, 41], [16, 40.6], [31, 41.3], [31, 41.3], [30.6, 26], [31, 9.6], [31, 9.6], [26, 4.6], [20.4, -.4]], seed),
    go([[20.6, .4], [21, 5], [20.8, 9.8], [20.8, 9.8], [26, 9.5], [30.6, 9.9]], seed + 1, 0.8),
    go([[6.5, 19], [14, 18.4], [23.5, 19]], seed + 2, 0.75),
    go([[6.3, 27.4], [12, 27.8], [18.5, 27.1]], seed + 3, 0.75),
  ];
}

// A checkbox, then the tick, which overshoots the box as a real one does.
function checkbox(x, y, k = 1) {
  const go = (pts, s, w) => stroke(pts.map(([u, v]) => [x + u * k, y + v * k]), s, w);
  return {
    box: go([[0, 14], [.4, 0], [.4, 0], [15, .6], [29.4, -.3], [29.4, -.3], [28.9, 14], [29.5, 28.6], [29.5, 28.6], [14, 28.1], [-.4, 28.9], [-.4, 28.9], [-.1, 21], [.2, 12.6]], 4),
    tick: go([[6.5, 13.5], [9.4, 17], [12.6, 22], [12.6, 22], [20, 9], [33.5, -6]], 2, 1.35),
  };
}

// Handwritten ? and !, about 24 units tall, each with its own dot.
function mark(kind, x, y, deg, seed, k = 1) {
  const r = (deg * Math.PI) / 180;
  const go = (pts, s, w) => stroke(pts.map(([u, v]) => [x + k * (u * Math.cos(r) - v * Math.sin(r)), y + k * (u * Math.sin(r) + v * Math.cos(r))]), s, w);
  return kind === "?"
    ? [go([[0, 5.5], [2.4, 1], [7.4, -.4], [11.6, 3], [10.6, 8], [6.6, 11.4], [5.6, 16.6]], seed, 1.25), go([[5.3, 21.6], [5.9, 22.2], [5.5, 22.9]], seed + 1, 1.9)]
    : [go([[1.2, 0], [.9, 8], [0, 16]], seed, 1.45), go([[-.3, 21.4], [.3, 22], [-.1, 22.7]], seed + 1, 1.9)];
}

const wide = {
  viewBox: "0 0 1136 132",
  line: stroke([
    [3, 78], [36, 86], [72, 72], [104, 36], [146, 14], [184, 34], [180, 78], [140, 112], [88, 108], [66, 76],
    [92, 40], [150, 42], [206, 76], [262, 110], [312, 96], [318, 52], [280, 18], [226, 20], [176, 56], [150, 94],
    [176, 122], [226, 112], [262, 74], [300, 40], [346, 42], [376, 74], [412, 96], [450, 84], [462, 54], [440, 36], [420, 54],
    [438, 82], [490, 90], [544, 68], [596, 52], [650, 62], [704, 75], [758, 71], [812, 67.2], [880, 68.6], [960, 67.2], [1030, 68.3], [1091, 67.6],
  ], 1),
  paper: [...sheet(104, 50, -12, 3), ...sheet(250, 38, 14, 6), ...sheet(331, 76, -7, 9)],
  marks: [...mark("?", 36, 30, -10, 3), ...mark("?", 184, 82, 8, 5), ...mark("!", 352, 8, 9, 2)],
  ...checkbox(1096, 53),
};
const narrow = {
  viewBox: "0 0 342 92",
  line: stroke([
    [2, 52], [18, 58], [36, 44], [56, 16], [82, 10], [94, 34], [78, 66], [46, 76], [30, 56], [46, 32], [84, 34],
    [116, 58], [142, 72], [158, 52], [144, 22], [114, 18], [90, 42], [84, 72], [110, 82], [142, 62],
    [168, 40], [192, 42], [214, 54], [240, 51], [272, 47.6], [305, 48.2],
  ], 1),
  paper: [...sheet(46, 30, -10, 3, 0.8), ...sheet(121, 27, 12, 6, 0.66), ...sheet(163, 58, -7, 9, 0.66)],
  marks: [...mark("?", 14, 18, -10, 3, 0.85), ...mark("!", 172, 12, 9, 2, 0.85)],
  ...checkbox(310, 36, 0.85),
};

writeFileSync(
  new URL("../src/components/untangleLine.paths.js", import.meta.url),
  `// Generated by scripts/generate-untangle-line.mjs. Change the drawing there.\nexport const UNTANGLE = ${JSON.stringify({ wide, narrow }, null, 2)};\n`
);
