import { useMemo } from 'react'
import { InformationCircleIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { Card } from '../shared/Card'
import StatCard from '../shared/StatCard'
import { fmtMoney } from '../../utils/formato'
import { calcularTotal } from '../../utils/calculo'

export default function Dashboard() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const { cargarCasoDemo, resetCaso, modo } = caso
  const t = useMemo(() => calcularTotal(caso, parametros), [caso, parametros])

  return (
    <div className="space-y-5">
      {/* Aviso de alcance (fijo del One-Kit) */}
      <div className="flex gap-3 items-start rounded-xl border border-cyan/35 bg-cyan/5 px-4 py-3 text-sm text-ink-soft">
        <InformationCircleIcon className="h-5 w-5 text-cyan shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-ink">Alcance:</strong> herramienta de uso{' '}
          <strong>educativo y orientativo</strong>, sujeta a{' '}
          <strong>revisión profesional</strong>. No reemplaza la liquidación oficial
          ante AFIP-ARCA. Validá siempre contra la normativa vigente.
        </p>
      </div>

      <Card>
        <h2 className="font-exo font-600 text-ink text-lg">Bienvenido a Ganancias Integrales</h2>
        <p className="text-sm text-mute mt-1">
          Elegí cómo arrancar: mirá un caso ya resuelto, o cargá el tuyo desde cero.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <button
            type="button"
            onClick={cargarCasoDemo}
            className={`relative text-left rounded-xl border px-4 py-3 ${
              modo === 'demo'
                ? 'border-ocean bg-ocean/10 ring-1 ring-ocean/60'
                : 'border-line hover:border-ocean/40'
            }`}
          >
            {modo === 'demo' && (
              <CheckCircleIcon className="h-5 w-5 text-ocean absolute top-3 right-3" />
            )}
            <p className="font-exo font-600 text-ocean text-sm pr-6">Ver caso de ejemplo</p>
            <p className="text-xs text-mute mt-1">
              Carga el caso resuelto de <strong className="text-ink-soft">Aldo Juárez</strong> (sueldo +
              honorarios propios) en las pestañas 1 a 5, para ver de dónde sale cada número.
            </p>
          </button>

          <button
            type="button"
            onClick={resetCaso}
            className={`relative text-left rounded-xl border px-4 py-3 ${
              modo === 'propio'
                ? 'border-cyan bg-cyan/10 ring-1 ring-cyan/60'
                : 'border-line hover:border-cyan/40'
            }`}
          >
            {modo === 'propio' && (
              <CheckCircleIcon className="h-5 w-5 text-cyan absolute top-3 right-3" />
            )}
            <p className="font-exo font-600 text-ink-soft text-sm pr-6">Cargar mi propio caso</p>
            <p className="text-xs text-mute mt-1">
              Vacía todos los campos (pestañas 1 a 5) para que cargues tus propios datos desde cero.
            </p>
          </button>
        </div>

        <hr className="my-4 border-line-soft" />
        <p className="text-sm text-ink-soft leading-relaxed">
          Los valores normativos (topes de deducciones, Mínimo No Imponible, Deducción
          Especial) son ajustables desde la pestaña{' '}
          <span className="text-ocean font-500">Parámetros</span>, lo que permite
          adaptar la herramienta a cada período fiscal sin tocar el código.
        </p>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Ganancia Neta Sujeta a Impuesto"
          value={fmtMoney(t.gananciaNetaSujetaAImpuesto)}
          hint="Bruta menos todas las deducciones"
          accent="cyan"
        />
        <StatCard
          label="Impuesto Determinado"
          value={fmtMoney(t.impuestoDeterminado)}
          hint={`Tramo ${(t.tramo.porcentaje * 100).toFixed(0)}% — Art. 94`}
          accent="ocean"
        />
        <StatCard
          label={t.saldo >= 0 ? 'Saldo a pagar' : 'Saldo a favor'}
          value={fmtMoney(Math.abs(t.saldo))}
          hint="Impuesto determinado menos retenciones"
          accent="amber"
        />
      </div>
    </div>
  )
}
