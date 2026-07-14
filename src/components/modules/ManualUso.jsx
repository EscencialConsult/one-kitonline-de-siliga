import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { Card, SectionTitle } from '../shared/Card'

const PASOS = [
  [
    'Recorré el caso de ejemplo',
    'Al entrar ya tenés cargado el caso "Aldo Juárez" — un profesional con sueldo en relación de dependencia y honorarios propios. Las pestañas 1 a 5 están numeradas en el orden lógico del cálculo, pero podés entrar a cualquiera libremente (útil si en clase solo querés mostrar un módulo puntual).',
  ],
  [
    '1. Ingresos (Ganancia Bruta)',
    'Sueldo neto anual (relación de dependencia) y/o honorarios profesionales (independiente), más las retenciones ya sufridas.',
  ],
  [
    '2. Gastos de la Actividad (Deducciones Específicas)',
    'Gastos necesarios para obtener, mantener y conservar la ganancia del independiente (ej. sueldo de personal, alquiler del consultorio).',
  ],
  [
    '3. Gastos Personales (Deducciones Generales)',
    'Servicio doméstico, seguros, prepaga, donaciones. Cada concepto respeta su propio tope (fijo o variable) — la fórmula del tope se muestra en vivo debajo del campo.',
  ],
  [
    '4. Mínimo Vital y Familia (Deducciones Personales)',
    'Mínimo No Imponible, Cargas de Familia (agregalas con el botón "+") y Deducción Especial, para llegar a la Ganancia Neta Sujeta a Impuesto.',
  ],
  [
    '5. Liquidación Final (Escala Art. 94)',
    'Se aplica la tabla del Art. 94 y se descuentan las retenciones ya sufridas para obtener el saldo a pagar o a favor.',
  ],
  [
    'Resultados en Vivo',
    'En las pestañas 1 a 5 hay un panel fijo arriba que muestra la Ganancia Neta Sujeta a Impuesto y el Impuesto Determinado, actualizados con cada dato que cargues — no hace falta llegar a la última pestaña para ver cómo va el cálculo.',
  ],
  [
    'Exportá el resultado',
    'Cuando termines, andá a Importar/Exportar y descargá el Esquema de DDJJ en PDF.',
  ],
  [
    'Ajustá los Parámetros si hace falta',
    'Los valores normativos (Deducción Especial, MNI, topes) están en Parámetros. Se actualizan semestralmente por IPC — solo tocalos si el período fiscal cambió.',
  ],
]

export default function ManualUso() {
  return (
    <div className="space-y-5">
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <SectionTitle sub="Referencia rápida del flujo, conceptos e interpretación de cada módulo (Fase 1: 4ta categoría).">
            Cómo usar SILIGA
          </SectionTitle>
          <a
            href="/pdf/manual_kit_one_siliga.pdf"
            download="Manual_SILIGA_One-Kit.pdf"
            className="shrink-0 inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-ocean/15 text-ocean border border-ocean/40 hover:bg-ocean/25 no-underline"
          >
            <ArrowDownTrayIcon className="h-4 w-4" />
            Descargar manual completo
          </a>
        </div>
      </Card>

      <Card>
        <h3 className="font-exo font-600 text-ocean text-sm mb-4">Flujo paso a paso</h3>
        <ol className="space-y-4">
          {PASOS.map(([titulo, texto], i) => (
            <li key={titulo} className="flex gap-4">
              <span className="shrink-0 h-7 w-7 rounded-full bg-ocean/15 text-ocean font-exo font-700 text-sm flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <p className="font-exo font-600 text-ink text-sm">{titulo}</p>
                <p className="text-sm text-mute mt-0.5 leading-relaxed">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  )
}
