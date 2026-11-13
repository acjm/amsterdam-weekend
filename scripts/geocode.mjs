// Geocodes addresses with OpenStreetMap Nominatim (1 request per second, per its usage policy).
import fs from 'node:fs';
const [,, inFile, outFile] = process.argv;
const addrs = JSON.parse(fs.readFileSync(inFile, 'utf8'));
const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
for (const [id, q] of Object.entries(addrs)) {
  if (out[id]) continue;
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=nl&q=${encodeURIComponent(q)}`;
  const r = await fetch(url, { headers: { 'User-Agent': 'AmsterdamWeekendPlanner/1.0 (personal trip planner)' } });
  const j = await r.json();
  out[id] = j[0] ? { lat: +(+j[0].lat).toFixed(6), lng: +(+j[0].lon).toFixed(6), match: j[0].display_name.slice(0, 90) } : null;
  console.log(id, out[id] ? out[id].match : 'NOT FOUND');
  fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
  await new Promise((res) => setTimeout(res, 1100));
}
