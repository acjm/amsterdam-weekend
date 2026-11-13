// Lists files in Commons categories (with author/licence) so the best photos can be chosen by eye.
// Usage: node scripts/commons-category.mjs <out.json> <max per cat> "Category:A" "Category:B" ...
import fs from 'node:fs';
const [,, outFile, maxStr, ...cats] = process.argv;
const UA = 'AmsterdamWeekendPlanner/1.0 (personal trip planner)';
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
for (const cat of cats) {
  if (out[cat]) continue;
  const files = []; let cont = {};
  while (files.length < Number(maxStr)) {
    const params = new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2', generator: 'categorymembers',
      gcmtitle: cat, gcmtype: 'file', gcmlimit: '50', prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata', iiurlwidth: '500',
      iiextmetadatafilter: 'Artist|LicenseShortName|DateTimeOriginal', ...cont,
    });
    let json;
    for (let a = 0; a < 5 && !json; a++) {
      const t = await (await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { 'User-Agent': UA } })).text();
      try { json = JSON.parse(t); } catch { await new Promise(r => setTimeout(r, 8000 * (a + 1))); }
    }
    for (const p of json?.query?.pages ?? []) {
      const ii = p.imageinfo?.[0]; if (!ii || ii.mime !== 'image/jpeg' || ii.width < 1600) continue;
      const m = ii.extmetadata ?? {};
      files.push({ title: p.title, w: ii.width, h: ii.height, thumb: ii.thumburl, page: ii.descriptionurl,
        artist: strip(m.Artist?.value), license: m.LicenseShortName?.value, date: strip(m.DateTimeOriginal?.value).slice(0, 10) });
    }
    if (!json?.continue) break; cont = json.continue;
    await new Promise(r => setTimeout(r, 1500));
  }
  out[cat] = files; console.log(cat, files.length);
  fs.writeFileSync(outFile, JSON.stringify(out, null, 2));
  await new Promise(r => setTimeout(r, 1500));
}
