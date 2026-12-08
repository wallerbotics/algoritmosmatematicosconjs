// Idioma de la página: lo define <html lang>. La raíz es inglés y /es/ es español.
export const LANG = document.documentElement.lang.startsWith('es') ? 'es' : 'en';
export const LOCALE = LANG === 'es' ? 'es-AR' : 'en-US';

const one = (x) => String(x) === '1';

const STR = {
  es: {
    days: ['sábado', 'domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes'],
    gregorian: 'El calendario gregoriano empieza en 1583.',
    pickDate: 'Elegí una fecha.',
    match: '✓ Coincide con el calendario de JavaScript',
    mismatch: (d) => `✗ El calendario dice ${d}`,
    sum: 'suma', hmod: 'h = suma mod 7',
    bNaN: 'Completá los tres campos con números enteros.',
    bRange: 'Cada valor tiene que estar entre 0 y 100.',
    bZero: 'Hace falta al menos un día nublado y uno de lluvia.',
    bBoth: 'Los días nublados con lluvia no pueden superar ni a los nublados ni a los de lluvia.',
    bOver: (n) => `Eso suma ${n} días distintos, más de 100.`,
    pCloudy: 'P(nublado)', pRain: 'P(lluvia)',
    days_n: (n) => `${n} día${one(n) ? '' : 's'}`,
    weeks: (w, d, y) => `${w} semana${one(w) ? '' : 's'} y ${d} día${one(d) ? '' : 's'} · ≈ ${y} años`,
    pickBoth: 'Elegí las dos fechas.',
    zFirst: 'Primero elegí una fecha en la calculadora de Zeller.',
    menuOpen: 'Abrir menú', menuClose: 'Cerrar menú',
  },
  en: {
    days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    gregorian: 'The Gregorian calendar starts in 1583.',
    pickDate: 'Pick a date.',
    match: '✓ Matches the JavaScript calendar',
    mismatch: (d) => `✗ The calendar says ${d}`,
    sum: 'sum', hmod: 'h = sum mod 7',
    bNaN: 'Fill in all three fields with whole numbers.',
    bRange: 'Each value has to be between 0 and 100.',
    bZero: 'You need at least one cloudy day and one rainy day.',
    bBoth: 'Cloudy days with rain can\'t be more than the cloudy days or the rainy days.',
    bOver: (n) => `That adds up to ${n} different days, more than 100.`,
    pCloudy: 'P(cloudy)', pRain: 'P(rain)',
    days_n: (n) => `${n} day${one(n) ? '' : 's'}`,
    weeks: (w, d, y) => `${w} week${one(w) ? '' : 's'} and ${d} day${one(d) ? '' : 's'} · ≈ ${y} years`,
    pickBoth: 'Pick both dates.',
    zFirst: 'First pick a date in the Zeller calculator.',
    menuOpen: 'Open menu', menuClose: 'Close menu',
  },
};
export const T = STR[LANG];
