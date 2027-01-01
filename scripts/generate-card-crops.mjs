// Generates the project-card pictures used on the homepage and /projects.
//
// Every card picture is a whole, recognisable view of the project on one
// 16:10 canvas, filled to the edges. The card box has the same ratio
// (.card-figure in theme.css), so nothing is cropped or letterboxed there:
// every framing decision happens HERE, once.
//
// Run: node scripts/generate-card-crops.mjs

import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../src/projects");
const at = (p) => resolve(root, p);

const W = 1280;
const H = 800;

const svg = (body, w = W, h = H) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);

const rounded = async (src, width, height, radius) =>
  sharp(src)
    .resize(width, height, { fit: "cover", position: "top" })
    .composite([{ input: svg(`<rect width="${width}" height="${height}" rx="${radius}"/>`, width, height), blend: "dest-in" }])
    .png()
    .toBuffer();

const cut = (from, rect) => sharp(at(from)).extract(rect).resize(W, H);

// The web app's overview with the participant's phone in front of it: the
// two screens the product consists of.
async function reimbursementApp() {
  const IBS = "digitalising-ibs-travel-reimbursements";
  const screen = { x: 40, y: 40, w: 1032, h: 719 };
  const phone = { x: 868, y: 250, w: 372, h: 510, pad: 11 };
  const inner = { w: phone.w - 2 * phone.pad, h: phone.h - 2 * phone.pad };
  return sharp({ create: { width: W, height: H, channels: 3, background: "#f1ede6" } }).composite([
    { input: svg(
      `<filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>` +
      `<rect x="${screen.x}" y="${screen.y + 10}" width="${screen.w}" height="${screen.h}" rx="12" fill="#3c281e" opacity=".16" filter="url(#s)"/>`), left: 0, top: 0 },
    { input: await rounded(at(`${IBS}/web-overview.webp`), screen.w, screen.h, 12), left: screen.x, top: screen.y },
    { input: svg(
      `<filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>` +
      `<rect x="${phone.x}" y="${phone.y + 12}" width="${phone.w}" height="${phone.h}" rx="36" fill="#3c281e" opacity=".3" filter="url(#s)"/>` +
      `<rect x="${phone.x}" y="${phone.y}" width="${phone.w}" height="${phone.h}" rx="36" fill="#1f1b18"/>`), left: 0, top: 0 },
    { input: await rounded(at(`${IBS}/mobile-status.webp`), inner.w, inner.h, 26), left: phone.x + phone.pad, top: phone.y + phone.pad },
  ]);
}

// One frame of the study's own MAGIC pointing demo: two displays, the
// eye-tracking glasses and the line of sight that moves the pointer. The
// video frame slices the hand on its right edge, so that edge fades out.
async function gazeScene() {
  const scene = await sharp(at("gaze-assisted-input/media/magic-demo-still.png"))
    .extract({ left: 3, top: 3, width: 894, height: 858 })
    .composite([{ input: svg(
      `<linearGradient id="f"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#fff"/></linearGradient>` +
      `<rect x="835" y="325" width="59" height="180" fill="url(#f)"/>`, 894, 858), left: 0, top: 0 }])
    .png()
    .toBuffer();
  const height = 752;
  const width = Math.round((894 * height) / 858);
  return sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } }).composite([
    { input: await sharp(scene).resize(width, height).toBuffer(), left: Math.round((W - width) / 2), top: 24 },
  ]);
}

const PICTURES = {
  "digitalising-ibs-travel-reimbursements/card-app.webp": reimbursementApp,
  // The whole interests dialog in the product it was designed for.
  "deskbird-hybrid-work/media/card-interests.webp": () =>
    cut("deskbird-hybrid-work/media/p10_interests-modal.png", { left: 0, top: 22, width: 1420, height: 888 }),
  "gaze-assisted-input/media/card-gaze-pointing.webp": gazeScene,
  "embraceme-soft-robotics/media/card-robot.webp": () =>
    cut("embraceme-soft-robotics/media/final-build.jpg", { left: 0, top: 625, width: 1219, height: 762 }),
  // The first card of the paper prototype, between the slice of the second
  // card on its right and the ROOMS heading under it.
  "smart-home-control/media/v2/card-josh-home.webp": () =>
    cut("smart-home-control/media/v2/A.jpg", { left: 55, top: 5, width: 920, height: 575 }),
};

for (const [to, make] of Object.entries(PICTURES)) {
  const info = await (await make()).webp({ quality: 78 }).toFile(at(to));
  console.log(`${to}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
