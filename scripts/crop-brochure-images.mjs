// Crops the photos out of the Mechanical Engineering brochure page images
// into optimised WebP files in public/images/mechanical.
// Usage: node scripts/crop-brochure-images.mjs <folder with p1_0.png … p4_0.png>
// Coordinates are in the brochure's 1786x2526 page pixels.
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs/promises";

const src = process.argv[2];
if (!src) {
  console.error("Usage: node scripts/crop-brochure-images.mjs <folder>");
  process.exit(1);
}
const out = path.resolve("public/images/mechanical");
await fs.mkdir(out, { recursive: true });

const S = 1.263; // display (1414 wide) -> source (1786 wide)
// [page, x1, y1, x2, y2] in display coordinates, inset to avoid the rounded frames
const crops = {
  "material-testing": [2, 150, 322, 562, 503],
  "cnc-machining": [2, 868, 548, 1302, 732],
  "heat-treatment-furnace": [2, 118, 782, 528, 948],
  "ndt-ultrasonic": [2, 873, 997, 1307, 1163],
  "welding": [2, 118, 1212, 558, 1373],
  "material-selection": [2, 863, 1422, 1302, 1578],
  "refinery": [3, 84, 330, 536, 493],
  "corrosion-pipeline": [3, 813, 545, 1327, 710],
  "pmi-xrf": [3, 85, 767, 580, 930],
  "hardness-testing": [3, 823, 977, 1325, 1138],
  "replica-metallography": [3, 85, 1192, 580, 1353],
  "failure-analysis": [3, 823, 1402, 1325, 1563],
  "tensile-testing": [1, 712, 712, 832, 876],
  "pressure-vessel": [1, 1178, 938, 1338, 1068],
  "refinery-inspector": [4, 840, 80, 1414, 455],
};

for (const [name, [page, x1, y1, x2, y2]] of Object.entries(crops)) {
  const left = Math.round(x1 * S), top = Math.round(y1 * S);
  const width = Math.round((x2 - x1) * S), height = Math.round((y2 - y1) * S);
  const info = await sharp(path.join(src, `p${page}_0.png`))
    .extract({ left, top, width, height })
    .resize({ width: Math.min(width, 1000), withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log(`${name}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}
