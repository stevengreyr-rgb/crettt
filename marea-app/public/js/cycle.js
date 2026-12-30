// Cálculos del ciclo. Funciones puras: las fechas son números de día (días desde 1970 en UTC),
// así no hay saltos por horario de verano.
export const toDay = key => { const [y, m, d] = key.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
export const toKey = day => new Date(day * 864e5).toISOString().slice(0, 10);
export const today = (d = new Date()) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;

export const LUTEAL = 14;          // días habituales entre la ovulación y el siguiente periodo
const isFlow = l => l && l.flow >= 2; // 1 es manchado y no cuenta como periodo
const mean = a => a.reduce((s, n) => s + n, 0) / a.length;

// Agrupa los días con sangrado en periodos. Se toleran huecos de un día.
export function periods(logs) {
  const days = Object.keys(logs).filter(k => isFlow(logs[k])).map(toDay).sort((a, b) => a - b);
  const out = [];
  for (const d of days) {
    const last = out.at(-1);
    if (last && d - last.end <= 2) last.end = d;
    else if (last && d - last.start < 12) last.end = d; // sangrado suelto dentro del mismo ciclo
    else out.push({ start: d, end: d });
  }
  return out;
}

export function stats(logs, settings, now) {
  const ps = periods(logs).filter(p => p.start <= now);
  const gaps = ps.slice(1).map((p, i) => ({ start: ps[i].start, length: p.start - ps[i].start }));
  const valid = gaps.filter(g => g.length >= 15 && g.length <= 60).slice(-6).map(g => g.length);
  const closed = ps.filter(p => p.end < now - 1).slice(-6).map(p => p.end - p.start + 1);
  return {
    periods: ps, cycles: gaps,
    cycle: valid.length ? Math.round(mean(valid)) : settings.cycle,
    period: closed.length ? Math.round(mean(closed)) : settings.period,
    spread: valid.length > 1 ? Math.max(...valid) - Math.min(...valid) : null,
    measured: valid.length,
  };
}

// Modelo completo para pintar cualquier día y saber qué viene.
export function model(logs, settings, now) {
  const s = stats(logs, settings, now);
  const last = s.periods.at(-1);
  if (!last) return { ...s, now, last: null, late: 0, starts: [], info: () => ({ phase: null }) };
  const expected = last.start + s.cycle;
  const late = Math.max(0, now - expected);
  const next = late ? now + 1 : expected;   // con retraso, lo esperamos a partir de mañana
  const starts = Array.from({ length: 14 }, (_, i) => next + i * s.cycle);
  const all = [...s.periods.map(p => ({ ...p, real: true })),
    ...starts.map(d => ({ start: d, end: d + s.period - 1, real: false }))]
    .filter((p, i, a) => !i || p.start > a[i - 1].start);
  const ongoing = now - last.start < s.period;

  function info(day) {
    let i = all.length - 1;
    while (i >= 0 && all[i].start > day) i--;
    if (i < 0) return { phase: null };
    const p = all[i], end = all[i + 1]?.start ?? p.start + s.cycle;
    const length = end - p.start, n = day - p.start + 1;
    // Un retraso no mueve hacia atrás la ovulación estimada del ciclo en curso.
    const ov = (all[i + 1]?.real ? end : p.start + s.cycle) - LUTEAL;
    const logged = isFlow(logs[toKey(day)]);
    const predicted = !logged && day >= now && (p.real ? p === all[s.periods.length - 1] && ongoing && n <= s.period : day <= p.end);
    const bleeding = logged || predicted || (p.real && day <= p.end);
    const phase = bleeding ? 'menstrual' : day < ov - 5 ? 'folicular' : day <= ov ? 'fertil' : 'lutea';
    return { phase, n, length, bleeding, logged, predicted, ovulation: day === ov, fertile: !bleeding && day >= ov - 5 && day <= ov, start: p.start };
  }
  return { ...s, now, last, late, next, starts, info };
}

// Fecha de renovación para que la caja llegue antes de un periodo previsto.
export const LEAD = 7;
export function syncDate(m, cadence, from = m.now) {
  const min = from + 20 + 30 * (cadence - 1);
  const p = m.starts.find(d => d - LEAD >= min);
  return p === undefined ? null : p - LEAD;
}
export function addMonths(day, n) {
  const d = new Date(day * 864e5), date = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n);
  const max = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(date, max));
  return d / 864e5;
}
