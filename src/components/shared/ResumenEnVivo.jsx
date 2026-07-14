import { useMemo } from 'react'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { fmtMoney } from '../../utils/formato'
import { calcularTotal } from '../../utils/calculo'

/**
 * Panel de Resultados en Vivo — fijo arriba de cada pestaña de cálculo.
 * Se recalcula con cada dato que carga el alumno, aunque el caso todavía
 * esté incompleto (blanco = 0), para que la interconexión entre módulos
 * (que son pestañas libres) no se pierda de vista.
 */
export default function ResumenEnVivo() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const t = useMemo(() => calcularTotal(caso, parametros), [caso, parametros])

  return (
    <div className="sticky top-0 z-10 mb-5 rounded-xl border border-cyan/30 bg-panel/95 backdrop-blur px-4 py-3">
      <p className="text-[10px] text-mute uppercase tracking-wide mb-2">Resultados en vivo</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <p className="text-mute">Ganancia Bruta</p>
          <p className="font-exo font-600 text-ink-soft mt-0.5">{fmtMoney(t.gananciaBruta)}</p>
        </div>
        <div>
          <p className="text-mute">Ganancia Neta Sujeta a Impuesto</p>
          <p className="font-exo font-700 text-ink text-sm mt-0.5">{fmtMoney(t.gananciaNetaSujetaAImpuesto)}</p>
        </div>
        <div>
          <p className="text-mute">Impuesto Determinado</p>
          <p className="font-exo font-700 text-ocean text-sm mt-0.5">{fmtMoney(t.impuestoDeterminado)}</p>
        </div>
        <div>
          <p className="text-mute">{t.saldo >= 0 ? 'Saldo a Pagar' : 'Saldo a Favor'}</p>
          <p className="font-exo font-700 text-amber text-sm mt-0.5">{fmtMoney(Math.abs(t.saldo))}</p>
        </div>
      </div>
    </div>
  )
}
