import { T } from './i18n.js';
import { congruenciaDeZeller, teoremaBayesiano, algoritmoDistanciaFechas, distanciaConZeller } from './funciones.js';

const $ = (id) => document.getElementById(id);
const iso = (d) => d.toISOString().slice(0, 10);
const hoy = new Date();
const hoyUTC = new Date(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()));

// Valores de ejemplo para que todo muestre un resultado al abrir la página.
$('zDate').value = '1969-07-20';
$('d1').value = `${hoy.getFullYear()}-01-01`;
$('d2').value = iso(hoyUTC);

$('zDate').addEventListener('input', () => { congruenciaDeZeller(); if (!$('dZOut').hidden) distanciaConZeller(); });
['bN', 'bL', 'bNL'].forEach((id) => $(id).addEventListener('input', teoremaBayesiano));
['d1', 'd2'].forEach((id) => $(id).addEventListener('input', () => {
  algoritmoDistanciaFechas();
  if (!$('dZOut').hidden) distanciaConZeller();
}));
$('dZeller').addEventListener('click', distanciaConZeller);

congruenciaDeZeller();
teoremaBayesiano();
algoritmoDistanciaFechas();

/* Fórmulas con KaTeX */
function renderTeX() {
  if (!window.katex) return;
  document.querySelectorAll('[data-tex]').forEach((el) => {
    window.katex.render(el.dataset.tex, el, { displayMode: true, throwOnError: false });
  });
}
window.katex ? renderTeX() : window.addEventListener('load', renderTeX);

/* Menú hamburguesa */
const nav = document.querySelector('nav');
const b = nav.querySelector('.burger');
const set = (o) => { nav.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.setAttribute('aria-label', o ? T.menuClose : T.menuOpen); };
b.addEventListener('click', () => set(!nav.classList.contains('open')));
nav.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', () => set(false)));
document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
document.addEventListener('click', (e) => !nav.contains(e.target) && set(false));
