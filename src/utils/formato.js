/** "12.5" | "" | null → número seguro */
export const num = (v) => Number(v) || 0

/**
 * Dos decimales fijos, sin redondear a entero: AFIP y las planillas de
 * cátedra trabajan siempre con centavos (confirmado por la profe).
 */
const ARS = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/** número → "$ 1.234.567,89" */
export function fmtMoney(n) {
  return ARS.format(num(n))
}
