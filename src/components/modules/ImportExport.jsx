import { useMemo } from 'react'
import { DocumentArrowDownIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { Card, SectionTitle } from '../shared/Card'
import { fmtMoney } from '../../utils/formato'
import { calcularTotal } from '../../utils/calculo'

const FILAS = (t) => [
  ['Ganancia Bruta (4ta cat.)', t.gananciaBruta],
  ['(–) Deducciones Específicas', -t.deduccionesEspecificas],
  ['Ganancia Neta (4ta cat.)', t.gananciaNeta],
  ['(–) Deducciones Generales', -t.generales.total],
  ['(–) Deducciones Personales', -t.personales.total],
  ['Ganancia Neta Sujeta a Impuesto', t.gananciaNetaSujetaAImpuesto],
  ['Impuesto Determinado (Art. 94)', t.impuestoDeterminado],
  ['(–) Retenciones (RG 4003)', -t.retenciones],
  ['(–) Pago a Cuenta (33% IDyC)', -t.pagoACuenta],
  [t.saldo >= 0 ? 'Saldo a Pagar' : 'Saldo a Favor', Math.abs(t.saldo)],
]

/** Esquema de DDJJ Persona Humana (ver REQUERIMIENTOS.md §5). */
export default function ImportExport() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const t = useMemo(() => calcularTotal(caso, parametros), [caso, parametros])

  // jsPDF es pesado: se carga recién al exportar (code-splitting).
  const handleExport = async () => {
    const { exportarEsquemaDDJJPDF } = await import('../../utils/pdf')
    exportarEsquemaDDJJPDF(t)
  }

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Esquema de DDJJ Persona Humana — cómputo ilustrativo, no el espejo del recibo de sueldo.">
          📊 Importar / Exportar Datos
        </SectionTitle>
      </Card>

      <Card>
        <div className="flex items-center justify-between gap-4 mb-3">
          <h3 className="flex items-center gap-2 font-exo font-600 text-ink text-sm">
            <DocumentArrowDownIcon className="h-5 w-5 text-cyan" />
            Esquema de DDJJ Persona Humana
          </h3>
          <button
            type="button"
            onClick={handleExport}
            className="shrink-0 inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg bg-ocean/15 text-ocean border border-ocean/40 hover:bg-ocean/25"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            Exportar PDF
          </button>
        </div>

        <div className="space-y-1">
          {FILAS(t).map(([label, monto]) => (
            <div key={label} className="flex items-center justify-between text-sm py-1.5 border-b border-line-soft last:border-0">
              <span className="text-ink-soft">{label}</span>
              <span className={monto < 0 ? 'text-mute' : 'text-ink font-500'}>{fmtMoney(monto)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
