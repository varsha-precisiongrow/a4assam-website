import fs from "fs";
import path from "path";
import { SitemapStream, streamToPromise } from "sitemap";
import { fileURLToPath } from "url";

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const domain = "https://a4assam.com"; 

function getDynamicRoutes() {
  const routesDir = path.join(__dirname, "src", "Pages");

  if (!fs.existsSync(routesDir)) return [];

  const routeFiles = fs.readdirSync(routesDir);

  return routeFiles
    .filter((file) => file.endsWith(".jsx"))
    .map((file) => {
      const routePath = file.replace(".jsx", "");
      return { path: `/${routePath}` };
    });
}

const dynamicRoutes = getDynamicRoutes();

const allRoutes = [
  { path: "/" },
  { path: "/about-us" },
  { path: "/about-us/:slug" },
  { path: "/business/:slug" },
  { path: "/government" },
  { path: "/governments/sectors" },
  { path: "/governments/whoiswho" },
  { path: "/services/what-to-buy" },
  { path: "/services/health-welfare" },
  { path: "/contact-us" },
  
  ...dynamicRoutes,
];

// Create sitemap stream
const sitemap = new SitemapStream({ hostname: domain });

// Create write stream
const writeStream = fs.createWriteStream(
  path.join(__dirname, "public", "sitemap.xml")
);

sitemap.pipe(writeStream);

// Add routes
allRoutes.forEach((route) => {
  sitemap.write({
    url: route.path,
    changefreq: "daily",
    priority: 0.8,
    lastmod: new Date().toISOString(),
  });
});

sitemap.end();

streamToPromise(sitemap)
  .then(() => console.log("✅ Sitemap.xml generated successfully!"))
  .catch((error) =>
    console.error("❌ Error generating sitemap:", error)
  );

