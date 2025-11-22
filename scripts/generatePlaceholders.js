const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();

const Photo = require("../db/photoModel");

async function gen() {
  const url = process.env.DB_URL;
  if (!url) {
    console.error("DB_URL not set in .env");
    process.exit(2);
  }
  await mongoose.connect(url);
  const photos = await Photo.find({}, "file_name").lean().exec();
  const outDir = path.join(__dirname, "..", "public", "images");
  fs.mkdirSync(outDir, { recursive: true });
  for (const p of photos) {
    const name = p.file_name || "placeholder.jpg";
    const filePath = path.join(outDir, name);
    if (fs.existsSync(filePath)) continue;
    const svg =
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">` +
      `<rect width="100%" height="100%" fill="#ddd"/>` +
      `<text x="50%" y="50%" font-family="Arial" font-size="16" fill="#666" dominant-baseline="middle" text-anchor="middle">${name}</text>` +
      `</svg>`;
    fs.writeFileSync(filePath, svg, "utf8");
    console.log("Wrote", filePath);
  }
  await mongoose.disconnect();
  console.log("Done");
}

gen().catch((err) => {
  console.error(err);
  process.exit(1);
});
