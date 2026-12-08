// Congruencia de Zeller para el calendario gregoriano.
// h: 0 = sábado, 1 = domingo, …, 6 = viernes.
export const DIAS = ['sábado', 'domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes'];

export class AlgoritmoDeZeller {
  /** @param {number} anio @param {number} mes 1–12 @param {number} dia */
  constructor(anio, mes, dia) {
    this.q = dia;
    this.m = mes < 3 ? mes + 12 : mes;
    this.Y = mes < 3 ? anio - 1 : anio;
  }

  pasos() {
    const { q, m, Y } = this;
    const t1 = Math.floor((13 * (m + 1)) / 5);
    const t2 = Math.floor(Y / 4);
    const t3 = Math.floor(Y / 100);
    const t4 = Math.floor(Y / 400);
    const suma = q + t1 + Y + t2 - t3 + t4;
    const h = ((suma % 7) + 7) % 7;
    return { q, m, Y, t1, t2, t3, t4, suma, h };
  }

  diaDeLaSemana() {
    return DIAS[this.pasos().h];
  }
}
