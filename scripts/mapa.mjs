// Plano de Navares para la sección «Cómo llegar» (src/components/Mapa.astro).
// Lee material/mapa/navares.osm (OpenStreetMap, API 0.6) y escribe src/data/mapa.ts: los trazos en metros desde el
// Salón Social (x al este, y al sur), con la longitud corregida por cos(latitud), simplificados a 1,5 m.
//   node scripts/mapa.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const raiz = new URL('..', import.meta.url);
const xml = readFileSync(new URL('material/mapa/navares.osm', raiz), 'utf8');
const LAT = 38.0359289, LON = -1.9334617, M = 111320, K = Math.cos((LAT * Math.PI) / 180);
const bb = xml.match(/<bounds minlat="([^"]+)" minlon="([^"]+)" maxlat="([^"]+)" maxlon="([^"]+)"/).slice(1).map(Number);
const X = (lon) => (lon - LON) * K * M, Y = (lat) => -(lat - LAT) * M;
const caja = [X(bb[1]), Y(bb[2]), X(bb[3]), Y(bb[0])];
const nodos = new Map([...xml.matchAll(/<node id="(\d+)"[^>]*? lat="([^"]+)" lon="([^"]+)"/g)].map((m) => [m[1], [X(+m[3]), Y(+m[2])]]));
const simple = (p, tol) => {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) { const q = L ? Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]); if (q > d) { d = q; k = i; } }
  return d <= tol ? [a, b] : [...simple(p.slice(0, k + 1), tol).slice(0, -1), ...simple(p.slice(k), tol)];
};
const dentro = ([x, y]) => x > caja[0] - 40 && x < caja[2] + 40 && y > caja[1] - 40 && y < caja[3] + 40;
const capas = { campos: [], pueblo: [], agua: [], acequias: [], caminos: [], calles: [], accesos: [], carretera: [] };
for (const [, cuerpo] of xml.matchAll(/<way [^>]*>([\s\S]*?)<\/way>/g)) {
  const t = Object.fromEntries([...cuerpo.matchAll(/<tag k="([^"]+)" v="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  const p = [...cuerpo.matchAll(/<nd ref="(\d+)"/g)].map((m) => nodos.get(m[1])).filter(Boolean);
  const capa = t.ref === 'RM-C16' ? 'carretera' : t.highway === 'residential' ? 'calles' : t.highway === 'unclassified' ? 'accesos' : t.highway === 'track' ? 'caminos' : t.waterway === 'ditch' ? 'acequias' : t.natural === 'water' ? 'agua' : t.landuse === 'farmland' ? 'campos' : t.landuse === 'residential' ? 'pueblo' : null;
  if (!capa || p.length < 2) continue;
  const cerrada = ['campos', 'pueblo', 'agua'].includes(capa);
  // Un trazo abierto se queda con lo que cae dentro del recorte, y un punto más a cada lado.
  const tramos = []; let act = [];
  if (cerrada) tramos.push(p); else p.forEach((q, i) => { if (dentro(q) || (p[i + 1] && dentro(p[i + 1])) || (p[i - 1] && dentro(p[i - 1]))) act.push(q); else if (act.length) { tramos.push(act); act = []; } });
  if (act.length) tramos.push(act);
  for (const s of tramos) { const r = cerrada ? [...simple(s.slice(0, Math.ceil(s.length / 2) + 1), 1.5).slice(0, -1), ...simple(s.slice(Math.ceil(s.length / 2)), 1.5).slice(0, -1)] : simple(s, 1.5); if (r.length > 1) capas[capa].push('M' + r.map((q) => q.map(Math.round).join(' ')).join('L') + (cerrada ? 'Z' : '')); }
}
const [x0, y0, x1, y1] = caja.map(Math.round);
writeFileSync(new URL('src/data/mapa.ts', raiz), `// Generado por scripts/mapa.mjs a partir de material/mapa/navares.osm. No se edita a mano.
// Datos © OpenStreetMap contributors, ODbL. En metros desde el Salón Social de Navares (${LAT}, ${LON}).
export const punto = { lat: ${LAT}, lon: ${LON} };
/** El recorte de los datos: x al este, y al sur. */
export const recorte = { x: ${x0}, y: ${y0}, ancho: ${x1 - x0}, alto: ${y1 - y0} };
export const plano = ${JSON.stringify(Object.fromEntries(Object.entries(capas).map(([k, v]) => [k, v.join('')])), null, 2)};
`);
console.log(caja.map(Math.round), Object.entries(capas).map(([k, v]) => `${k} ${v.length} (${v.join('').length})`).join(', '));
