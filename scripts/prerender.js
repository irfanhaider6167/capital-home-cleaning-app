import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const serverDir = path.join(rootDir, "dist-server");
const SITE_URL = "https://capitalcleaning.site";

function buildSitemap(routes) {
  const today = new Date().toISOString().split("T")[0];

  const urls = routes
    .map((route) => {
      const loc = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
      const priority =
        route === "/" ? "1.0" : route.split("/").length === 2 ? "0.9" : "0.8";

      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

async function prerender() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const serverEntryUrl = pathToFileURL(
    path.join(serverDir, "entry-server.js"),
  ).href;
  const { render, getRoutes } = await import(serverEntryUrl);

  const routes = getRoutes();

  for (const route of routes) {
    const { html, head } = render(route);

    const finalHtml = template
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", html);

    const outputPath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.replace(/^\//, ""), "index.html");

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, finalHtml, "utf-8");
  }

  // Auto-generate updated sitemap.xml with all 85 routes
  const sitemapXml = buildSitemap(routes);
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");

  // Cleanup temporary SSR folder
  fs.rmSync(serverDir, { recursive: true, force: true });
  console.log(
    `Success: ${routes.length} static pages + sitemap.xml generated.`,
  );
}

prerender().catch((err) => {
  console.error("Pre-render failed:", err);
  process.exit(1);
});
