// One-off helper: converts original course photos into optimised WebP files
// in public/images/courses. Usage: node scripts/optimize-images.mjs <sourceDir>
import sharp from "sharp";
import path from "node:path";
import fs from "node:fs/promises";

const src = process.argv[2];
if (!src) {
  console.error("Usage: node scripts/optimize-images.mjs <folder with original course images>");
  process.exit(1);
}
const out = path.resolve("public/images/courses");
await fs.mkdir(out, { recursive: true });

const map = {
  "full_stack_developer.jpg": "full-stack.webp",
  "artificial_intelligence_data_science.jpg": "ai-data-science.webp",
  "cybersecurity.png": "cybersecurity.webp",
  "c.png": "c.webp",
  "cpp.png": "cpp.webp",
  "java.png": "java.webp",
  "python.jpg": "python.webp",
  "ms_office_tally.png": "ms-office-tally.webp",
  "interview.jpg": "interview.webp",
  "ai.jpg": "ai-ml-dl.webp",
  "framework.jpg": "frameworks.webp",
  "final_year_projects.jpeg": "final-year-projects.webp",
  "internship_raining.jpeg": "internship.webp",
};

for (const [from, to] of Object.entries(map)) {
  const info = await sharp(path.join(src, from))
    .resize({ width: 800, height: 520, fit: "cover", withoutEnlargement: false })
    .webp({ quality: 80 })
    .toFile(path.join(out, to));
  console.log(`${from} -> ${to} (${Math.round(info.size / 1024)} KB)`);
}
