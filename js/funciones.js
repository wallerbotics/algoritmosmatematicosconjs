import { AlgoritmoDeZeller } from './clasedezeller.js';
import { T, LANG, LOCALE } from './i18n.js';

const $ = (id) => document.getElementById(id);
const DIA_MS = 1000 * 3600 * 24;
const nf = new Intl.NumberFormat(LOCALE);
const dec = (x, n) => (LANG === 'es' ? x.toFixed(n).replace('.', ',') : x.toFixed(n));

/** "2021-03-15" → { anio, mes, dia, t } con t en UTC, o null si no es válida. */
export function leerFecha(valor) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor || '');
  if (!m) return null;
  const [anio, mes, dia] = m.slice(1).map(Number);
  const t = Date.UTC(anio, mes - 1, dia);
  const d = new Date(t);
  if (d.getUTCFullYear() !== anio || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null;
  return { anio, mes, dia, t };
}

function pasosHTML(el, filas) {
  el.replaceChildren(...filas.flatMap(([k, v]) => {
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    return [dt, dd];
  }));
}

/* ---------- Zeller ---------- */
export function congruenciaDeZeller() {
  const f = leerFecha($('zDate').value);
  if (!f || f.anio < 1583) {
    $('zErr').textContent = f ? T.gregorian : T.pickDate;
    $('zOut').textContent = '—'; $('zCheck').textContent = ''; $('zSteps').replaceChildren();
    return null;
  }
  $('zErr').textContent = '';
  const z = new AlgoritmoDeZeller(f.anio, f.mes, f.dia);
  const p = z.pasos();
  const dia = z.diaDeLaSemana();
  $('zOut').textContent = dia[0].toUpperCase() + dia.slice(1);
  const real = new Date(f.t).toLocaleDateString(LOCALE, { weekday: 'long', timeZone: 'UTC' });
  $('zCheck').textContent = real.toLowerCase() === dia.toLowerCase() ? T.match : T.mismatch(real);
  pasosHTML($('zSteps'), [
    ['q, m, Y', `${p.q}, ${p.m}, ${p.Y}`],
    ['⌊13(m+1)/5⌋', p.t1],
    ['⌊Y/4⌋ ⌊Y/100⌋ ⌊Y/400⌋', `${p.t2}  ${p.t3}  ${p.t4}`],
    [T.sum, nf.format(p.suma)],
    [T.hmod, `${p.h} → ${dia}`],
  ]);
  return f;
}

/* ---------- Bayes ---------- */
export function teoremaBayesiano() {
  const leer = (id) => { const v = $(id).value.trim(); const n = Number(v); return v === '' || !Number.isInteger(n) ? NaN : n; };
  const N = leer('bN'), L = leer('bL'), NL = leer('bNL');
  let err = '';
  if ([N, L, NL].some(Number.isNaN)) err = T.bNaN;
  else if ([N, L, NL].some((x) => x < 0 || x > 100)) err = T.bRange;
  else if (N === 0 || L === 0) err = T.bZero;
  else if (NL > Math.min(N, L)) err = T.bBoth;
  else if (N + L - NL > 100) err = T.bOver(N + L - NL);
  $('bErr').textContent = err;
  ['bN', 'bL', 'bNL'].forEach((id) => err ? $(id).setAttribute('aria-invalid', 'true') : $(id).removeAttribute('aria-invalid'));
  if (err) {
    $('bOut1').textContent = $('bOut2').textContent = '—';
    $('bBar1').style.width = $('bBar2').style.width = '0';
    $('bSteps').replaceChildren();
    return;
  }
  const pN = N / 100, pL = L / 100, pNdadoL = NL / L;
  const pLdadoN = (pNdadoL * pL) / pN; // Bayes
  const pct = (x) => (LANG === 'es' ? `${dec(x * 100, 1)} %` : `${dec(x * 100, 1)}%`);
  $('bOut1').textContent = pct(pNdadoL);
  $('bOut2').textContent = pct(pLdadoN);
  $('bBar1').style.width = `${pNdadoL * 100}%`;
  $('bBar2').style.width = `${pLdadoN * 100}%`;
  pasosHTML($('bSteps'), [
    [T.pCloudy, `${N}/100 = ${pN.toFixed(2)}`],
    [T.pRain, `${L}/100 = ${pL.toFixed(2)}`],
    ['P(N | L)', `${NL}/${L} = ${pNdadoL.toFixed(3)}`],
    ['P(L | N)', `${pNdadoL.toFixed(3)} × ${pL.toFixed(2)} / ${pN.toFixed(2)} = ${pLdadoN.toFixed(3)}`],
  ]);
}

/* ---------- Distancia entre fechas ---------- */
function describir(dias) {
  const semanas = Math.floor(dias / 7), resto = dias % 7;
  const anios = dias / 365.2425;
  return T.weeks(nf.format(semanas), resto, dec(anios, 2));
}

export function algoritmoDistanciaFechas() {
  const a = leerFecha($('d1').value), b = leerFecha($('d2').value);
  if (!a || !b) {
    $('dErr').textContent = T.pickBoth;
    $('dOut').textContent = '—'; $('dSub').textContent = '';
    return null;
  }
  $('dErr').textContent = '';
  const dias = Math.round(Math.abs(b.t - a.t) / DIA_MS);
  $('dOut').textContent = T.days_n(nf.format(dias));
  $('dSub').textContent = describir(dias);
  return { a, b };
}

export function distanciaConZeller() {
  const fechas = algoritmoDistanciaFechas();
  const z = leerFecha($('zDate').value);
  const box = $('dZOut');
  if (!fechas || !z) {
    $('dErr').textContent = !z ? T.zFirst : $('dErr').textContent;
    box.hidden = true;
    return;
  }
  const d = (x) => nf.format(Math.round(Math.abs(x.t - z.t) / DIA_MS));
  const etiqueta = (x) => new Date(x.t).toLocaleDateString(LOCALE, { timeZone: 'UTC' });
  pasosHTML($('dZSteps'), [
    ['Zeller', etiqueta(z)],
    [`→ ${etiqueta(fechas.a)}`, T.days_n(d(fechas.a))],
    [`→ ${etiqueta(fechas.b)}`, T.days_n(d(fechas.b))],
  ]);
  box.hidden = false;
}
