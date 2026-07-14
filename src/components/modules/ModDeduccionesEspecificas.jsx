import { useMemo } from 'react'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { Card, SectionTitle } from '../shared/Card'
import StatCard from '../shared/StatCard'
import Aviso from '../shared/Aviso'
import { fmtMoney } from '../../utils/formato'
import { calcularDeduccionesEspecificas, calcularGananciaNeta } from '../../utils/calculo'

export default function ModDeduccionesEspecificas() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const { deduccionesEspecificas, updateGrupo } = caso
  const especificas = useMemo(() => calcularDeduccionesEspecificas(caso, parametros), [caso, parametros])
  const gananciaNeta = useMemo(() => calcularGananciaNeta(caso, parametros), [caso, parametros])

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Gastos necesarios para obtener, mantener y conservar la ganancia del independiente.">
          2. Gastos de la Actividad (Deducciones Específicas)
        </SectionTitle>
        <Aviso tono="cyan">
          Gastos de automotor topean a {fmtMoney(parametros.tope_gastos_automotor)} (histórico). Del Impuesto a
          los Débitos y Créditos, el 67% se deduce acá y el 33% es Pago a Cuenta del impuesto final.
        </Aviso>
      </Card>

      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs text-mute">Sueldo y cargas sociales de personal</span>
            <input
              type="number"
              value={deduccionesEspecificas.sueldoSecretaria}
              onChange={(e) => updateGrupo('deduccionesEspecificas', 'sueldoSecretaria', e.target.value)}
              placeholder="Ej: sueldo de la secretaria del consultorio"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block">
            <span className="text-xs text-mute">Alquiler de consultorio/oficina</span>
            <input
              type="number"
              value={deduccionesEspecificas.alquilerConsultorio}
              onChange={(e) => updateGrupo('deduccionesEspecificas', 'alquilerConsultorio', e.target.value)}
              placeholder="Ej: alquiler mensual × meses pagados"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block">
            <span className="text-xs text-mute">Amortizaciones de bienes muebles</span>
            <input
              type="number"
              value={deduccionesEspecificas.amortizaciones}
              onChange={(e) => updateGrupo('deduccionesEspecificas', 'amortizaciones', e.target.value)}
              placeholder="Ej: instalaciones, computadoras"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block">
            <span className="text-xs text-mute">Gastos de automotor (real gastado)</span>
            <input
              type="number"
              value={deduccionesEspecificas.gastosAutomotor}
              onChange={(e) => updateGrupo('deduccionesEspecificas', 'gastosAutomotor', e.target.value)}
              placeholder="Ej: nafta, service, seguro del auto"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block">
            <span className="text-xs text-mute">Impuesto a los Débitos y Créditos (cuenta bancaria) — total pagado</span>
            <input
              type="number"
              value={deduccionesEspecificas.impuestoDebCred}
              onChange={(e) => updateGrupo('deduccionesEspecificas', 'impuestoDebCred', e.target.value)}
              placeholder="Ej: lo que te cobró el banco en el año"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
          <label className="block">
            <span className="text-xs text-mute">Gastos varios de consultorio (luz, papelería, revistas)</span>
            <input
              type="number"
              value={deduccionesEspecificas.gastosMenoresConsultorio}
              onChange={(e) => updateGrupo('deduccionesEspecificas', 'gastosMenoresConsultorio', e.target.value)}
              placeholder="Ej: luz, teléfono, papelería, revistas técnicas"
              className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
            />
          </label>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Deducciones Específicas" value={fmtMoney(especificas.total)} accent="amber" />
        <StatCard label="Ganancia Neta (post específicas)" value={fmtMoney(gananciaNeta)} accent="cyan" />
        <StatCard label="Pago a Cuenta (33% IDyC)" value={fmtMoney(especificas.pagoACuenta)} accent="ocean" />
      </div>
    </div>
  )
}
