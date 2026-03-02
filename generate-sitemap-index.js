
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Your website domain (remove trailing slash)
const domain = "https://a4assam.com";

function updateSitemapIndex() {
  const sitemapPath = path.join(__dirname, "public", "sitemap.xml");
  const sitemapIndexPath = path.join(__dirname, "public", "sitemap-index.xml");

  // Check if sitemap.xml exists
  if (!fs.existsSync(sitemapPath)) {
    console.log("❌ sitemap.xml not found. Cannot create sitemap index.");
    return;
  }

  // Get last modified date
  const sitemapStats = fs.statSync(sitemapPath);
  const lastModifiedDate = sitemapStats.mtime.toISOString();

  // Create sitemap index XML
  const sitemapIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${domain}/sitemap.xml</loc>
    <lastmod>${lastModifiedDate}</lastmod>
  </sitemap>
</sitemapindex>`;

  // Write file
  fs.writeFileSync(sitemapIndexPath, sitemapIndexContent);

  console.log("✅ Sitemap index generated successfully!");
}

// Run function
updateSitemapIndex();
