import { useState, useMemo } from 'react'
import { Card, SectionTitle } from '../shared/Card'
import ProgressBar from '../shared/ProgressBar'

const ITEMS = [
  'Confirmar el período fiscal y actualizar Parámetros (los valores de Art. 30 y la escala del Art. 94 cambian por semestre)',
  'Determinar la Ganancia Bruta por categoría (Fase 1: solo 4ta)',
  'Cargar las Deducciones Específicas del independiente (gastos necesarios para obtener la ganancia)',
  'Cargar las Deducciones Generales (Art. 85) respetando los topes fijos y porcentuales',
  'Aplicar Deducciones Personales (Art. 30): MNI, Cargas de Familia, Deducción Especial',
  'Verificar la escala progresiva (Art. 94) correspondiente al tramo',
  'Descontar retenciones/percepciones/anticipos (RG 4003 si es empleado)',
  'Exportar el Esquema de DDJJ Persona Humana en PDF',
]

export default function Checklist() {
  const [checked, setChecked] = useState(() => ITEMS.map(() => false))

  const done = useMemo(() => checked.filter(Boolean).length, [checked])
  const pct = (done / ITEMS.length) * 100

  const toggle = (i) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Verificá cada paso del esquema determinativo antes de dar por cerrada la liquidación.">
          ✅ Checklist de Liquidación
        </SectionTitle>
        <p className="text-xs text-mute mb-2">
          Progreso: {done} / {ITEMS.length} ítems completados
        </p>
        <ProgressBar value={pct} />
      </Card>

      <Card>
        <div className="space-y-1">
          {ITEMS.map((item, i) => (
            <label
              key={item}
              className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-line-soft cursor-pointer"
            >
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => toggle(i)}
                className="h-4 w-4 accent-cyan"
              />
              <span
                className={`text-sm ${checked[i] ? 'text-mute line-through' : 'text-ink-soft'}`}
              >
                {item}
              </span>
            </label>
          ))}
        </div>
      </Card>
    </div>
  )
}
