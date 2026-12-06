import * as fs from "node:fs";
import * as path from "node:path";

const entry = `Sate Padang, Minangkabau

Bahan: 500 g daging sapi, potong dadu 2 cm; 2 sdm tepung beras; 1 L kaldu sapi. Bumbu halus: 5 siung bawang merah, 3 siung bawang putih, 2 cm kunyit, 2 cm jahe, 1 sdm ketumbar sangrai, 1 sdt jintan, 1/2 sdt lada, 1 sdt garam. Aromatik: 2 batang serai geprek, 3 lembar daun jeruk, 1 lembar daun kunyit.

Rebus daging dalam kaldu 40 menit api sedang sampai empuk mudah diiris; angkat daging, saring kaldu. Tumis bumbu halus, serai, dan daun jeruk 5 menit api sedang sampai harum dan berminyak. Larutkan tepung beras dalam kaldu, tuang ke tumisan, aduk 10 menit api kecil sampai kuah kental mengilap, melapisi sendok, dan tak lagi berasa tepung mentah. Tusuk daging, bakar di atas arang api sedang 6-8 menit, balik sekali, sampai pinggirnya berbintik gosong dan renyah.

Sajikan panas dengan ketupat, siram kuah kuning yang menggenang, taburi bawang goreng, 1 sdt cabai rawit iris, dan perasan jeruk nipis. Aroma kunyit dan ketumbar mengepul; daging lumer, kuah gurih pedas.`;

try {
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}
