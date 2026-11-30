import fs from "node:fs/promises";
import path from "node:path";

const gallery = path.join(process.cwd(), "out", "galeria");
for (const file of await fs.readdir(gallery)) {
  if (/^trabalho-\d+\.(?:jpe?g|png)$/i.test(file)) {
    await fs.rm(path.join(gallery, file));
  }
}
console.log("Originais de fotos removidos da exportação; versões WebP permanecem disponíveis.");
