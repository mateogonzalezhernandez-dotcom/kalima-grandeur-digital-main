import sharp from "sharp";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");
const svg = readFileSync(join(publicDir, "kalima-k.svg"));

const out = [
  ["favicon-16.png", 16],
  ["favicon-32.png", 32],
  ["apple-touch-icon.png", 180],
];

for (const [name, size] of out) {
  await sharp(svg).resize(size, size).png().toFile(join(publicDir, name));
  console.log("wrote", name);
}
