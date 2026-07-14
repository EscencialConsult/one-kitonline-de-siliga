import { useMemo } from 'react'
import { useCaso } from '../../context/CasoContext'
import { Card, SectionTitle } from '../shared/Card'
import StatCard from '../shared/StatCard'
import { fmtMoney } from '../../utils/formato'
import { calcularGananciaBruta } from '../../utils/calculo'

export default function ModGananciaBruta() {
  const caso = useCaso()
  const { sueldoNetoAnual, honorariosProfesionales, retencionesSufridas, updateCampo } = caso
  const gananciaBruta = useMemo(() => calcularGananciaBruta(caso), [caso])

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Ingresos por relación de dependencia y/o actividad independiente, imputados por lo percibido.">
          1. Ingresos (Ganancia Bruta — 4ta Categoría)
        </SectionTitle>
      </Card>

      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs text-mute">Sueldo neto anual (dependencia)</span>
            <input
              type="number"
              value={sueldoNetoAnual}
              onChange={(e) => updateCampo('sueldoNetoAnual', e.target.value)}
              placeholder="Ej: sueldo neto de todo el año"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block">
            <span className="text-xs text-mute">Honorarios profesionales (independiente)</span>
            <input
              type="number"
              value={honorariosProfesionales}
              onChange={(e) => updateCampo('honorariosProfesionales', e.target.value)}
              placeholder="Ej: total facturado en el año"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-xs text-mute">Retenciones ya sufridas (RG 4003)</span>
            <input
              type="number"
              value={retencionesSufridas}
              onChange={(e) => updateCampo('retencionesSufridas', e.target.value)}
              placeholder="Ej: lo que ya te retuvo el empleador"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
        </div>
      </Card>

      <StatCard label="Ganancia Bruta (4ta cat.)" value={fmtMoney(gananciaBruta)} accent="cyan" />
    </div>
  )
}
