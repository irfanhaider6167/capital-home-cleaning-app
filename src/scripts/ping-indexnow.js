import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sitemapPath = path.resolve(__dirname, "../dist/sitemap.xml");

const INDEXNOW_KEY = "f461b7c081bd4ae096c0e1ca6129df5b";
const HOST = "www.capitalcleaning.site";
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

async function pingIndexNow() {
  if (!fs.existsSync(sitemapPath)) {
    console.error(
      "dist/sitemap.xml nahi mili. Pehle 'npm run build' chalayein.",
    );
    process.exit(1);
  }

  const sitemapXml = fs.readFileSync(sitemapPath, "utf-8");
  const urlList = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );

  if (urlList.length === 0) {
    console.error("Sitemap mein koi URL nahi mila.");
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (response.status === 200 || response.status === 202) {
    console.log(
      `Success (HTTP ${response.status}): ${urlList.length} URLs IndexNow ko bhej diye gaye.`,
    );
  } else {
    const errorText = await response.text();
    console.error(`Failed (HTTP ${response.status}):`, errorText);
  }
}

pingIndexNow();
