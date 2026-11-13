// Finds candidate photos on Wikimedia Commons for each place, with author + licence metadata.
// Usage: node scripts/commons-candidates.mjs <queries.json> <out.json>
import fs from 'node:fs';
const [,, inFile, outFile] = process.argv;
const queries = JSON.parse(fs.readFileSync(inFile, 'utf8'));
const UA = 'AmsterdamWeekendPlanner/1.0 (personal trip planner; contact via commons talk)';
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
for (const [key, q] of Object.entries(queries)) {
  if (out[key]) continue;
  const params = new URLSearchParams({
    action: 'query', format: 'json', formatversion: '2', generator: 'search',
    gsrsearch: `${q} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '10',
    prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '500',
    iiextmetadatafilter: 'Artist|LicenseShortName|ImageDescription|DateTimeOriginal|LicenseUrl',
  });
  let json;
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { 'User-Agent': UA } });
    const text = await res.text();
    try { json = JSON.parse(text); break; } catch { await new Promise(r => setTimeout(r, 8000 * (attempt + 1))); }
  }
  if (!json) { console.log(key, 'FAILED'); continue; }
  const pages = (json.query?.pages ?? []).sort((a, b) => a.index - b.index);
  out[key] = pages.map(p => {
    const ii = p.imageinfo?.[0] ?? {};
    const m = ii.extmetadata ?? {};
    return {
      title: p.title, w: ii.width, h: ii.height, mime: ii.mime, thumb: ii.thumburl,
      page: ii.descriptionurl, artist: strip(m.Artist?.value), license: m.LicenseShortName?.value,
      date: strip(m.DateTimeOriginal?.value).slice(0, 10), desc: strip(m.ImageDescription?.value).slice(0, 160),
    };
  }).filter(c => c.mime === 'image/jpeg' && c.w >= 1000);
  console.log(key, out[key].length);
  fs.writeFileSync(outFile, JSON.stringify(out, null, 2));
  await new Promise(r => setTimeout(r, 1500));
}
fs.writeFileSync(outFile, JSON.stringify(out, null, 2));
