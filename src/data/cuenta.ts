// La cuenta atrás, aparte de site.ts: es lo único de los datos que usa el navegador (src/motion/ui.ts), y así
// el script no carga con todos los textos de la página (2,4 KB con gzip). site.ts toma de aquí la fecha y la hora.
export const EVENTO = { start: '2027-01-09T19:30:00+01:00', time: '19:30' } as const;

// Comparar fechas civiles, sin contar horas ni depender del huso del visitante.
const madrid = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid', day: 'numeric', month: 'numeric', year: 'numeric',
});
function diaMadrid(fecha: Date) {
  const partes = madrid.formatToParts(fecha);
  const valor = (tipo: string) => Number(partes.find((p) => p.type === tipo)?.value);
  return Date.UTC(valor('year'), valor('month') - 1, valor('day')) / 86_400_000;
}

const inicio = new Date(EVENTO.start);
const diaInicio = diaMadrid(inicio);

export function countdown(now: Date = new Date()): string {
  if (now >= inicio) return '';
  const dias = diaInicio - diaMadrid(now);
  if (dias === 0) return `Hoy a las ${EVENTO.time}`;
  if (dias === 1) return `Mañana a las ${EVENTO.time}`;
  return `Faltan ${dias} días`;
}
