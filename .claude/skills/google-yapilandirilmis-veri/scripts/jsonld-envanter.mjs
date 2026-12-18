#!/usr/bin/env node
/*
 * Her sayfadaki JSON-LD'yi listeler ve bariz sorunları yazar.
 * Kullanım: node jsonld-envanter.mjs <site-kökü> [--limit N]
 * Site haritasını (<kök>/sitemap.xml) okur, her URL'yi Playwright Chromium ile açar.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Playwright bulunamadı: npm i -D playwright (veya global kurulumu kullanın).");
  process.exit(1);
}

const root = (process.argv[2] ?? "").replace(/\/$/, "");
if (!root) {
  console.error("Kullanım: node jsonld-envanter.mjs https://alanadi.com [--limit N]");
  process.exit(1);
}
const limitArg = process.argv.indexOf("--limit");
const limit = limitArg > 0 ? Number(process.argv[limitArg + 1]) : Infinity;

const forbidden = new Set(["AggregateRating", "Review"]);
const typesOf = (node) => [].concat(node?.["@type"] ?? []);

function walk(value, visit) {
  if (Array.isArray(value)) return value.forEach((item) => walk(item, visit));
  if (value && typeof value === "object") {
    visit(value);
    Object.values(value).forEach((item) => walk(item, visit));
  }
}

function check(blocks, visibleText) {
  const problems = [];
  const types = new Map();
  if (blocks.length > 1) problems.push(`${blocks.length} ayrı JSON-LD bloğu (tek @graph önerilir)`);

  for (const raw of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (error) {
      problems.push(`JSON ayrıştırılamadı: ${error.message}`);
      continue;
    }
    walk(data, (node) => {
      for (const type of typesOf(node)) {
        types.set(type, (types.get(type) ?? 0) + 1);
        if (forbidden.has(type)) problems.push(`yasaklı tür: ${type}`);
        if (type === "BlogPosting" || type === "Article" || type === "NewsArticle") {
          if (node.mainEntityOfPage) {
            if (!node.image) problems.push(`${type}: image yok`);
            if (!node.datePublished) problems.push(`${type}: datePublished yok`);
            if (node.headline && !visibleText.includes(node.headline)) problems.push(`${type}: başlık sayfada görünmüyor`);
          }
        }
        if (type === "BreadcrumbList") {
          for (const item of node.itemListElement ?? []) {
            if (!item.name || !item.position) problems.push("BreadcrumbList: name/position eksik");
          }
        }
        if (type === "ImageObject" && node.contentUrl) {
          const rights = ["creator", "creditText", "copyrightNotice", "license"].some((key) => node[key]);
          if (!rights) problems.push(`ImageObject hak alanı yok: ${node.contentUrl}`);
        }
        if (type === "Event" && (!node.startDate || !node.location)) problems.push("Event: startDate/location eksik");
        if (type === "VideoObject" && (!node.name || !node.thumbnailUrl || !node.uploadDate)) {
          problems.push("VideoObject: name/thumbnailUrl/uploadDate eksik");
        }
      }
      if (node.offers?.price !== undefined || node.price !== undefined) problems.push("fiyat alanı var");
    });
  }
  return { types, problems };
}

const browser = await chromium.launch();
const page = await browser.newPage();

await page.goto(`${root}/sitemap.xml`, { waitUntil: "domcontentloaded" });
const sitemap = await page.content();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replace(/^https?:\/\/[^/]+/, root)).slice(0, limit);

const totals = new Map();
let problemCount = 0;
for (const url of urls) {
  const response = await page.goto(url, { waitUntil: "networkidle" });
  const blocks = await page.$$eval('script[type="application/ld+json"]', (nodes) => nodes.map((node) => node.textContent ?? ""));
  const visibleText = await page.evaluate(() => document.body.innerText);
  const { types, problems } = check(blocks, visibleText);
  for (const [type, count] of types) totals.set(type, (totals.get(type) ?? 0) + count);
  problemCount += problems.length;
  console.log(`\n${response?.status()} ${url}`);
  console.log(`  türler: ${[...types.keys()].sort().join(", ") || "(yok)"}`);
  for (const problem of new Set(problems)) console.log(`  ! ${problem}`);
}
await browser.close();

console.log(`\n${urls.length} sayfa, ${problemCount} sorun.`);
console.log("Tür toplamları:");
for (const [type, count] of [...totals].sort((a, b) => b[1] - a[1])) console.log(`  ${type}: ${count}`);
