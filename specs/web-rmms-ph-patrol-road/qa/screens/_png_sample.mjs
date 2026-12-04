import { readFileSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));

function sample(path) {
  const b = readFileSync(path);
  const w = b.readUInt32BE(16);
  const h = b.readUInt32BE(20);
  let off = 8;
  const idats = [];
  while (off < b.length) {
    const len = b.readUInt32BE(off);
    const type = b.slice(off + 4, off + 8).toString("ascii");
    const data = b.slice(off + 8, off + 8 + len);
    if (type === "IDAT") idats.push(data);
    if (type === "IEND") break;
    off += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idats));
  let dark = 0;
  let bright = 0;
  let n = 0;
  let red = 0;
  const stride = 1 + w * 4;
  for (let y = 0; y < h; y += Math.max(1, Math.floor(h / 50))) {
    const row = y * stride;
    for (let x = 0; x < w; x += Math.max(1, Math.floor(w / 50))) {
      const i = row + 1 + x * 4;
      const r = raw[i];
      const g = raw[i + 1];
      const bl = raw[i + 2];
      const lum = (r + g + bl) / 3;
      if (lum < 20) dark++;
      else bright++;
      if (r > 200 && g < 80 && bl < 80) red++;
      n++;
    }
  }
  return {
    w,
    h,
    dark,
    bright,
    n,
    darkRatio: Number((dark / n).toFixed(3)),
    red,
    blank: dark / n > 0.92,
  };
}

const out = {};
for (const id of ["S0", "S1", "QA-20"]) {
  out[id] = sample(join(dir, id + ".png"));
}
writeFileSync(join(dir, "_png_sample.json"), JSON.stringify(out, null, 2), "utf8");
console.log(JSON.stringify(out, null, 2));
