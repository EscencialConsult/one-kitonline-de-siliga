import { createContext, useState, useEffect, useCallback } from 'react'

const LOCAL_STORAGE_KEY = 'esc_params_ganancias_v1'

/**
 * Esquema único de parámetros (núcleo fijo del One-Kit).
 * Solo incluye valores YA confirmados por el profesor especialista
 * (ver REQUERIMIENTOS.md). Los valores de Art. 30 (MNI, cargas de familia)
 * y la escala completa del Art. 94 se agregan al cablear utils/calculo.js —
 * no inventar cifras acá.
 */
export const PARAM_SCHEMA = [
  {
    section: 'Período fiscal',
    fields: [{ key: 'periodo_fiscal', label: 'Año', value: 2025, step: 1 }],
  },
  {
    section: 'Deducción Especial (Art. 30, inc. C)',
    fields: [
      { key: 'deduccion_especial_simple_2025', label: 'Simple 2025 ($)', value: 15776269.32, step: 1000 },
      { key: 'deduccion_especial_incrementada_2025', label: 'Incrementada 2025 ($)', value: 21636026.5, step: 1000 },
    ],
  },
  {
    section: 'Mínimo No Imponible y Cargas de Familia (Art. 30)',
    fields: [
      { key: 'mni_anual_2025', label: 'MNI anual 2025 ($)', value: 4507505.52, step: 1000 },
      { key: 'cargas_conyuge_2025', label: 'Cónyuge/conviviente 2025 ($)', value: 4245166.13, step: 1000 },
      { key: 'cargas_hijo_2025', label: 'Hijo/hijastro 2025 ($)', value: 2140852.77, step: 1000 },
      { key: 'cargas_hijo_incapacitado_2025', label: 'Hijo incapacitado 2025 ($)', value: 4281705.53, step: 1000 },
    ],
  },
  {
    section: 'Topes — Deducciones Generales (Art. 85)',
    fields: [
      { key: 'tope_seguro_vida_2025', label: 'Seguro vida/retiro 2025 ($)', value: 573817.13, step: 100 },
      { key: 'tope_seguro_vida_2026', label: 'Seguro vida/retiro 2026 ($)', value: 753472.14, step: 100 },
      { key: 'tope_gastos_sepelio', label: 'Gastos de sepelio ($, histórico)', value: 996.23, step: 1 },
      { key: 'tope_prepaga_pct', label: 'Prepaga/honorarios médicos (% gcia. neta)', value: 0.05, step: 0.01 },
      { key: 'tope_donaciones_pct', label: 'Donaciones (% gcia. neta)', value: 0.05, step: 0.01 },
      { key: 'tope_gastos_automotor', label: 'Gastos de automotor ($, histórico)', value: 7200, step: 100 },
    ],
  },
]

/** Defaults derivados del esquema → { clave: valor } */
export const PARAM_DEFAULTS = PARAM_SCHEMA.reduce((acc, group) => {
  group.fields.forEach((f) => {
    acc[f.key] = f.value
  })
  return acc
}, {})

export const ParametrosContext = createContext(null)

export function ParametrosProvider({ children }) {
  const [parametros, setParametros] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
    return saved ? { ...PARAM_DEFAULTS, ...JSON.parse(saved) } : { ...PARAM_DEFAULTS }
  })

  const [isCustom, setIsCustom] = useState(
    () => localStorage.getItem(LOCAL_STORAGE_KEY) !== null,
  )

  useEffect(() => {
    if (isCustom) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(parametros))
    }
  }, [parametros, isCustom])

  const updateParametro = useCallback((key, value) => {
    setParametros((prev) => ({ ...prev, [key]: Number(value) || 0 }))
    setIsCustom(true)
  }, [])

  const resetToDefaults = useCallback(() => {
    setParametros({ ...PARAM_DEFAULTS })
    setIsCustom(false)
    localStorage.removeItem(LOCAL_STORAGE_KEY)
  }, [])

  return (
    <ParametrosContext.Provider
      value={{ parametros, schema: PARAM_SCHEMA, updateParametro, resetToDefaults, isCustom }}
    >
      {children}
    </ParametrosContext.Provider>
  )
}
