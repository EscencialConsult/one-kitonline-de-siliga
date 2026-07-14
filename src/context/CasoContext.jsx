import { createContext, useContext, useState, useCallback } from 'react'

const CasoContext = createContext(null)

let UID = 0
const nextId = () => ++UID

/** tipo: 'conyuge' | 'hijo' */
export const nuevaCargaFamilia = () => ({
  id: nextId(),
  tipo: 'hijo',
  ingresoPropio: '',
  edad: '',
  incapacitado: false,
  residente: true,
})

/**
 * Estado del caso — Fase 1 (4ta categoría: relación de dependencia +
 * autónomo/profesional, incluyendo el caso combinado). Ver REQUERIMIENTOS.md.
 */
const CASO_INICIAL = {
  perfil: 'combinado', // 'dependencia' | 'independiente' | 'combinado'
  modo: 'propio', // 'demo' | 'propio' — qué tarjeta de Inicio está activa

  // Ganancia bruta 4ta categoría
  sueldoNetoAnual: '',
  honorariosProfesionales: '',

  // Retenciones ya sufridas (RG 4003, si tiene relación de dependencia)
  retencionesSufridas: '',

  // Deducciones específicas (gastos necesarios para obtener/mantener/conservar
  // la ganancia del independiente — Art. 87 y ss.)
  deduccionesEspecificas: {
    sueldoSecretaria: '',
    alquilerConsultorio: '',
    amortizaciones: '',
    gastosAutomotor: '', // real gastado; se topea en el motor
    impuestoDebCred: '', // total pagado; 67% deducible acá, 33% pago a cuenta
    gastosMenoresConsultorio: '',
  },

  // Deducciones generales (Art. 85 — algunas con tope fijo, otras con tope %)
  deduccionesGenerales: {
    empleadaDomestica: '',
    seguroVidaRetiro: '',
    prepagaHonorariosMedicos: '',
    gastosSepelio: '',
    donaciones: '', // real donado; se topea al 5% de la ganancia neta
  },

  // Cargas de familia (Art. 30) — se completa al cablear el motor de cálculo
  cargasFamilia: [],
}

/**
 * Caso demo "Aldo Juárez" (ver REQUERIMIENTOS.md §4 y §7). Es el estado
 * inicial por defecto: la profe confirmó que arrancar con un caso resuelto
 * es mejor pedagógicamente que un formulario vacío de 20 campos.
 */
function buildCasoDemo() {
  return {
    perfil: 'combinado',
    modo: 'demo',
    sueldoNetoAnual: 29646000,
    honorariosProfesionales: 50956200,
    retencionesSufridas: 2078000,
    deduccionesEspecificas: {
      sueldoSecretaria: 6800000,
      alquilerConsultorio: 2000000,
      amortizaciones: 330000,
      gastosAutomotor: 200000, // se topea a $7.200 en el motor
      impuestoDebCred: 430086, // 67% deducible, 33% pago a cuenta
      gastosMenoresConsultorio: 812266.77, // "Gastos varios de consultorio" — la profe confirmó usar el valor que balancea la demo, ver REQUERIMIENTOS.md §7
    },
    deduccionesGenerales: {
      empleadaDomestica: 3640000,
      seguroVidaRetiro: '',
      prepagaHonorariosMedicos: 2400000,
      gastosSepelio: '',
      donaciones: 5000000, // se topea al 5% de la ganancia neta en el motor
    },
    cargasFamilia: [
      { id: nextId(), tipo: 'conyuge', ingresoPropio: 1330000, edad: '', incapacitado: false, residente: true },
      { id: nextId(), tipo: 'hijo', ingresoPropio: 0, edad: 15, incapacitado: false, residente: true },
      { id: nextId(), tipo: 'hijo', ingresoPropio: 0, edad: 20, incapacitado: false, residente: true },
    ],
  }
}

export function CasoProvider({ children }) {
  const [caso, setCaso] = useState(() => buildCasoDemo())

  const updateCampo = useCallback(
    (campo, val) => setCaso((c) => ({ ...c, [campo]: val })),
    [],
  )

  const updateGrupo = useCallback(
    (grupo, campo, val) =>
      setCaso((c) => ({ ...c, [grupo]: { ...c[grupo], [campo]: val } })),
    [],
  )

  // --- Cargas de familia ---
  const addCargaFamilia = useCallback(
    () => setCaso((c) => ({ ...c, cargasFamilia: [...c.cargasFamilia, nuevaCargaFamilia()] })),
    [],
  )
  const updateCargaFamilia = useCallback(
    (id, campo, val) =>
      setCaso((c) => ({
        ...c,
        cargasFamilia: c.cargasFamilia.map((x) => (x.id === id ? { ...x, [campo]: val } : x)),
      })),
    [],
  )
  const removeCargaFamilia = useCallback(
    (id) => setCaso((c) => ({ ...c, cargasFamilia: c.cargasFamilia.filter((x) => x.id !== id) })),
    [],
  )

  /** Vuelve a cargar el caso demo "Aldo Juárez" desde cero. */
  const cargarCasoDemo = useCallback(() => setCaso(buildCasoDemo()), [])

  /** Vacía el simulador para que el alumno cargue su propio caso. */
  const resetCaso = useCallback(() => setCaso(CASO_INICIAL), [])

  const value = {
    ...caso,
    updateCampo,
    updateGrupo,
    addCargaFamilia,
    updateCargaFamilia,
    removeCargaFamilia,
    cargarCasoDemo,
    resetCaso,
  }

  return <CasoContext.Provider value={value}>{children}</CasoContext.Provider>
}

export function useCaso() {
  const ctx = useContext(CasoContext)
  if (!ctx) throw new Error('useCaso debe usarse dentro de <CasoProvider>')
  return ctx
}
