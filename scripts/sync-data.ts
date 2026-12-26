import * as fs from "fs";
import * as path from "path";
import { parse } from "csv-parse/sync";

const SHEET_ID = "1TbJxkn_ru-MqlmC0hyMYQ4VgX2QwLI6zmNw6H7U7c1k";

// Har tab ka apna exact GID yahan set ho gaya hai
const TABS = [
  { name: "Products", gid: "0" },
  { name: "Categories", gid: "377256535" },
  { name: "Brands", gid: "656070453" },
  { name: "Machine Models", gid: "1884521252" },
  { name: "Machine Sales", gid: "1974906098" },
];

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function getUsedSparesImageMap(): Map<string, string[]> {
  const imageMap = new Map<string, string[]>();
  const usedSparesDir = path.join(process.cwd(), "public", "images", "used-spares");

  if (!fs.existsSync(usedSparesDir)) return imageMap;

  const entries = fs.readdirSync(usedSparesDir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const folderName = entry.name;
    const folderPath = path.join(usedSparesDir, folderName);

    const files = fs
      .readdirSync(folderPath)
      .filter((file) => {
        if (file.startsWith(".")) return false;
        return IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase());
      })
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      )
      .slice(0, 6);

    if (files.length > 0) {
      const urls = files.map(
        (file) =>
          `/images/used-spares/${encodeURIComponent(folderName)}/${encodeURIComponent(file)}`
      );
      imageMap.set(folderName.trim().toLowerCase(), urls);
    }
  }

  return imageMap;
}

async function sync() {
  const usedSparesMap = getUsedSparesImageMap();

  for (const tab of TABS) {
    // Direct raw CSV export API bina kisi data format change (zero gayab kiye bina) ke
    const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${tab.gid}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: ${tab.name}`);
    }

    const csvData = await response.text();

    const result: Record<string, any>[] = parse(csvData, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      relax_quotes: true,
    });

    // Used Spares ke folder se auto-detect karke up to 6 images attach karo
    if (tab.name === "Products" && usedSparesMap.size > 0) {
      let matchedCount = 0;

      for (const item of result) {
        const partNumber = String(item.partNumber || "").trim().toLowerCase();
        const folderImages = partNumber ? usedSparesMap.get(partNumber) : undefined;

        if (folderImages && folderImages.length > 0) {
          item.images = folderImages;
          item.image = folderImages[0];
          matchedCount++;
        }
      }

      console.log(`📸 Attached multi-images for ${matchedCount} used spare product(s)`);
    }

    const fileName = tab.name.toLowerCase().replace(/\s+/g, "-");
    const filePath = path.join(process.cwd(), "data", `${fileName}.json`);

    fs.writeFileSync(filePath, JSON.stringify(result, null, 2));

    console.log(`✅ Synced ${tab.name} -> ${fileName}.json`);
  }
}

sync().catch(console.error);