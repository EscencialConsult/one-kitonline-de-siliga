import { num } from './formato'

/**
 * Motor de cálculo — Impuesto a las Ganancias, Fase 1 (4ta categoría,
 * liquidación anual, período fiscal 2025). Ver REQUERIMIENTOS.md.
 *
 * No hardcodear topes/deducciones acá — todo sale de `parametros`
 * (ParametrosContext), salvo la escala del Art. 94 que es una tabla fija de
 * ley (fuente oficial AFIP-ARCA, citada abajo) y no un valor editable simple.
 */

/**
 * Escala del Art. 94 — Liquidación Anual y Final 2025.
 * Fuente: AFIP-ARCA, Resolución General 4.003 — actualización IPC INDEC
 * según Art. 73 Ley 27.743.
 * https://www.afip.gob.ar/gananciasYBienes/ganancias/personas-humanas-sucesiones-indivisas/declaracion-jurada/documentos/Tabla-Art-94-LIG-liquidacion-anual-y-final-2025.pdf
 */
export const ESCALA_ART94_2025 = [
  { desde: 0, hasta: 1749901.45, cuotaFija: 0, porcentaje: 0.05 },
  { desde: 1749901.45, hasta: 3499802.89, cuotaFija: 87495.07, porcentaje: 0.09 },
  { desde: 3499802.89, hasta: 5249704.34, cuotaFija: 244986.2, porcentaje: 0.12 },
  { desde: 5249704.34, hasta: 7874556.52, cuotaFija: 454974.38, porcentaje: 0.15 },
  { desde: 7874556.52, hasta: 15749113.04, cuotaFija: 848702.2, porcentaje: 0.19 },
  { desde: 15749113.04, hasta: 23623669.56, cuotaFija: 2344867.94, porcentaje: 0.23 },
  { desde: 23623669.56, hasta: 35435504.34, cuotaFija: 4156015.94, porcentaje: 0.27 },
  { desde: 35435504.34, hasta: 53153256.52, cuotaFija: 7345211.33, porcentaje: 0.31 },
  { desde: 53153256.52, hasta: Infinity, cuotaFija: 12837714.51, porcentaje: 0.35 },
]

/** Ganancia bruta 4ta categoría = sueldo neto anual + honorarios profesionales. */
export function calcularGananciaBruta(caso) {
  return num(caso.sueldoNetoAnual) + num(caso.honorariosProfesionales)
}

/**
 * Deducciones específicas del independiente (gastos para obtener, mantener y
 * conservar la ganancia). El Impuesto a los Débitos y Créditos (IDyC) se
 * divide: 67% deducible acá, 33% es Pago a Cuenta del impuesto final (sin
 * certificado MiPyME) — no es una deducción de la base imponible.
 */
export function calcularDeduccionesEspecificas(caso, parametros) {
  const e = caso.deduccionesEspecificas

  const gastosAutomotor = Math.min(num(e.gastosAutomotor), parametros.tope_gastos_automotor)
  const idyc = num(e.impuestoDebCred)
  const idycDeducible = idyc * 0.67
  const pagoACuenta = idyc * 0.33

  const total =
    num(e.sueldoSecretaria) +
    num(e.alquilerConsultorio) +
    num(e.amortizaciones) +
    gastosAutomotor +
    idycDeducible +
    num(e.gastosMenoresConsultorio)

  return { total, gastosAutomotor, idycDeducible, pagoACuenta }
}

/** Ganancia neta por categoría = bruta − deducciones específicas (piso 0). */
export function calcularGananciaNeta(caso, parametros) {
  return Math.max(0, calcularGananciaBruta(caso) - calcularDeduccionesEspecificas(caso, parametros).total)
}

/**
 * Deducciones Generales (Art. 85), cada una topeada según Parámetros.
 * gananciaNeta se usa como base del tope porcentual de prepaga/honorarios médicos.
 */
export function calcularDeduccionesGenerales(caso, parametros, gananciaNeta) {
  const g = caso.deduccionesGenerales

  const empleadaDomestica = Math.min(num(g.empleadaDomestica), parametros.mni_anual_2025)
  const seguroVidaRetiro = Math.min(num(g.seguroVidaRetiro), parametros.tope_seguro_vida_2025)
  const gastosSepelio = Math.min(num(g.gastosSepelio), parametros.tope_gastos_sepelio)
  const topePrepaga = gananciaNeta * parametros.tope_prepaga_pct
  const prepagaHonorariosMedicos = Math.min(num(g.prepagaHonorariosMedicos), topePrepaga)
  const topeDonaciones = gananciaNeta * parametros.tope_donaciones_pct
  const donaciones = Math.min(num(g.donaciones), topeDonaciones)

  const total =
    empleadaDomestica + seguroVidaRetiro + gastosSepelio + prepagaHonorariosMedicos + donaciones

  return {
    empleadaDomestica,
    seguroVidaRetiro,
    gastosSepelio,
    prepagaHonorariosMedicos,
    donaciones,
    total,
  }
}

/**
 * Valida si una carga de familia es computable (Art. 30):
 * - Ingreso propio del familiar no debe superar el MNI anual.
 * - Hijos: menores de 18 años, salvo incapacitados (sin límite de edad).
 * - Debe ser residente en el país.
 */
export function esCargaValida(carga, parametros) {
  if (num(carga.ingresoPropio) > parametros.mni_anual_2025) return false
  if (!carga.residente) return false
  if (carga.tipo === 'hijo' && !carga.incapacitado && num(carga.edad) >= 18) return false
  return true
}

function montoCarga(carga, parametros) {
  if (carga.tipo === 'conyuge') return parametros.cargas_conyuge_2025
  if (carga.incapacitado) return parametros.cargas_hijo_incapacitado_2025
  return parametros.cargas_hijo_2025
}

/** Suma de cargas de familia válidas. */
export function calcularCargasFamilia(caso, parametros) {
  return caso.cargasFamilia
    .filter((c) => esCargaValida(c, parametros))
    .reduce((acc, c) => acc + montoCarga(c, parametros), 0)
}

/**
 * Deducciones Personales (Art. 30): MNI + Cargas de Familia + Deducción Especial
 * + doceava parte adicional (si la Deducción Especial es la incrementada —
 * Apartado 2, relación de dependencia: se suma 1/12 de la suma de las tres
 * deducciones personales anteriores. Ver REQUERIMIENTOS.md §7-A).
 * La Deducción Especial es incrementada si el caso tiene ingresos de relación de
 * dependencia (sueldo neto anual > 0); si es solo autónomo/profesional, es la simple.
 */
export function calcularDeduccionesPersonales(caso, parametros) {
  const mni = parametros.mni_anual_2025
  const cargasFamilia = calcularCargasFamilia(caso, parametros)
  const esIncrementada = num(caso.sueldoNetoAnual) > 0
  const deduccionEspecial = esIncrementada
    ? parametros.deduccion_especial_incrementada_2025
    : parametros.deduccion_especial_simple_2025

  const doceavaParte = esIncrementada ? (mni + cargasFamilia + deduccionEspecial) / 12 : 0

  const total = mni + cargasFamilia + deduccionEspecial + doceavaParte

  return { mni, cargasFamilia, deduccionEspecial, doceavaParte, total }
}

/** Busca el tramo de la escala del Art. 94 correspondiente a una ganancia neta sujeta a impuesto. */
export function buscarTramoArt94(gananciaNetaSujetaAImpuesto) {
  return (
    ESCALA_ART94_2025.find(
      (t) => gananciaNetaSujetaAImpuesto >= t.desde && gananciaNetaSujetaAImpuesto < t.hasta,
    ) ?? ESCALA_ART94_2025[ESCALA_ART94_2025.length - 1]
  )
}

/** Impuesto determinado según la escala progresiva del Art. 94. */
export function calcularEscalaArt94(gananciaNetaSujetaAImpuesto) {
  const tramo = buscarTramoArt94(gananciaNetaSujetaAImpuesto)
  const excedente = gananciaNetaSujetaAImpuesto - tramo.desde
  return tramo.cuotaFija + excedente * tramo.porcentaje
}

/** Orquesta todo el esquema determinativo de Fase 1 para un caso completo. */
export function calcularTotal(caso, parametros) {
  const gananciaBruta = calcularGananciaBruta(caso)
  const especificas = calcularDeduccionesEspecificas(caso, parametros)
  const gananciaNeta = calcularGananciaNeta(caso, parametros)
  const generales = calcularDeduccionesGenerales(caso, parametros, gananciaNeta)
  const personales = calcularDeduccionesPersonales(caso, parametros)

  const gananciaNetaSujetaAImpuesto = Math.max(
    0,
    gananciaNeta - generales.total - personales.total,
  )

  const impuestoDeterminado = calcularEscalaArt94(gananciaNetaSujetaAImpuesto)
  const retenciones = num(caso.retencionesSufridas)
  const saldo = impuestoDeterminado - retenciones - especificas.pagoACuenta

  return {
    gananciaBruta,
    deduccionesEspecificas: especificas.total,
    especificas,
    gananciaNeta,
    generales,
    personales,
    gananciaNetaSujetaAImpuesto,
    impuestoDeterminado,
    retenciones,
    pagoACuenta: especificas.pagoACuenta,
    saldo,
    tramo: buscarTramoArt94(gananciaNetaSujetaAImpuesto),
  }
}
