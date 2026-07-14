import { useMemo } from 'react'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { Card, SectionTitle } from '../shared/Card'
import StatCard from '../shared/StatCard'
import Aviso from '../shared/Aviso'
import { fmtMoney } from '../../utils/formato'
import { calcularTotal } from '../../utils/calculo'

export default function ModEscalaLiquidacion() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const t = useMemo(() => calcularTotal(caso, parametros), [caso, parametros])

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Impuesto determinado según la tabla del Art. 94, menos retenciones/percepciones/anticipos.">
          5. Liquidación Final (Escala Art. 94)
        </SectionTitle>
        <Aviso tono="cyan">
          Cálculo: Cuota Fija ({fmtMoney(t.tramo.cuotaFija)}) + [{(t.tramo.porcentaje * 100).toFixed(0)}% sobre
          el excedente de {fmtMoney(t.tramo.desde)}] = Impuesto Determinado ({fmtMoney(t.impuestoDeterminado)}).
        </Aviso>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard
          label="Ganancia Neta Sujeta a Impuesto"
          value={fmtMoney(t.gananciaNetaSujetaAImpuesto)}
          accent="cyan"
        />
        <StatCard label="Impuesto Determinado (Art. 94)" value={fmtMoney(t.impuestoDeterminado)} accent="ocean" />
        <StatCard label="Retenciones sufridas (RG 4003)" value={fmtMoney(t.retenciones)} accent="cyan" />
        <StatCard label="Pago a Cuenta (33% IDyC)" value={fmtMoney(t.pagoACuenta)} accent="cyan" />
        <StatCard
          label={t.saldo >= 0 ? 'Saldo a pagar' : 'Saldo a favor'}
          value={fmtMoney(Math.abs(t.saldo))}
          accent={t.saldo >= 0 ? 'amber' : 'ocean'}
        />
      </div>
    </div>
  )
}
