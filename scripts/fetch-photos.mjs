// Resolves chosen photos to Commons file titles and fetches thumbnail URLs at Commons' standard widths,
// plus author, licence and description, into src/data/photos.generated.json.
import fs from 'node:fs';
const picks = JSON.parse(fs.readFileSync('scripts/photo-picks.json', 'utf8'));
const groups = JSON.parse(fs.readFileSync('scripts/candidates.json', 'utf8'));
const UA = 'AmsterdamWeekendPlanner/1.0 (personal trip planner)';
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const titles = {};
for (const [key, ref] of Object.entries(picks)) {
  if (ref.startsWith('File:')) { titles[key] = ref; continue; }
  const [g, i] = [ref.slice(0, ref.lastIndexOf(':')), ref.slice(ref.lastIndexOf(':') + 1)];
  const c = groups[g]?.find((x) => x.id.endsWith(':' + i));
  if (!c) throw new Error(`no candidate ${ref}`);
  titles[key] = c.title;
}
const unique = [...new Set(Object.values(titles))];
const out = {};
async function api(params) {
  for (let a = 0; a < 5; a++) {
    const t = await (await fetch(`https://commons.wikimedia.org/w/api.php?${new URLSearchParams(params)}`, { headers: { 'User-Agent': UA } })).text();
    try { return JSON.parse(t); } catch { await new Promise((r) => setTimeout(r, 8000 * (a + 1))); }
  }
  throw new Error('api failed');
}
for (let b = 0; b < unique.length; b += 40) {
  const batch = unique.slice(b, b + 40);
  for (const width of [500, 960, 1280, 1920]) {
    const j = await api({ action: 'query', format: 'json', formatversion: '2', titles: batch.join('|'), prop: 'imageinfo',
      iiprop: 'url|size|extmetadata', iiurlwidth: String(width),
      iiextmetadatafilter: 'Artist|LicenseShortName|LicenseUrl|ImageDescription|DateTimeOriginal' });
    for (const p of j.query.pages) {
      const ii = p.imageinfo?.[0]; if (!ii) { console.log('MISSING', p.title); continue; }
      const m = ii.extmetadata ?? {};
      const e = (out[p.title] ??= { w: ii.width, h: ii.height, src: {}, page: ii.descriptionurl,
        artist: strip(m.Artist?.value).slice(0, 80), license: m.LicenseShortName?.value ?? '', licenseUrl: m.LicenseUrl?.value,
        date: strip(m.DateTimeOriginal?.value).slice(0, 10), });
      if (width < ii.width) e.src[width] = ii.thumburl;
      else if (!e.src.full) e.src[width] = ii.url; // image smaller than requested width: use the original once
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
}
fs.writeFileSync('src/data/photos.generated.json', JSON.stringify(out, null, 1));
fs.writeFileSync('scripts/photo-titles.json', JSON.stringify(titles, null, 1));
for (const [k, t] of Object.entries(titles)) console.log(k, '|', t.replace('File:', '').slice(0, 60), '|', out[t]?.date, '|', out[t]?.desc?.slice(0, 110));
