import { useMemo } from 'react'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { Card, SectionTitle } from '../shared/Card'
import StatCard from '../shared/StatCard'
import { fmtMoney, num } from '../../utils/formato'
import { calcularGananciaNeta, calcularDeduccionesGenerales } from '../../utils/calculo'

function Campo({ label, tope, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="text-xs text-mute">
        {label} <span className="text-mute/70">— tope {tope}</span>
      </span>
      <input
        type="number"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
      />
    </label>
  )
}

/** Fórmula visible del tope %, para transparencia pedagógica. */
function FormulaTope({ pct, gananciaNeta, valorCargado, valorDeducible }) {
  const topeMaximo = gananciaNeta * pct
  const capado = num(valorCargado) > topeMaximo
  return (
    <p className="text-[11px] text-mute mt-1.5">
      Fórmula aplicada: {pct * 100}% × Ganancia Neta ({fmtMoney(gananciaNeta)}) ={' '}
      <span className="text-ink-soft">{fmtMoney(topeMaximo)}</span> tope máximo
      {capado && (
        <span className="text-amber"> — te pasaste, se deduce {fmtMoney(valorDeducible)}</span>
      )}
    </p>
  )
}

export default function ModDeduccionesGenerales() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const { deduccionesGenerales, updateGrupo } = caso
  const set = (campo) => (e) => updateGrupo('deduccionesGenerales', campo, e.target.value)

  const gananciaNeta = useMemo(() => calcularGananciaNeta(caso, parametros), [caso, parametros])
  const generales = useMemo(
    () => calcularDeduccionesGenerales(caso, parametros, gananciaNeta),
    [caso, parametros, gananciaNeta],
  )

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Gastos personales admitidos por ley (Art. 85). Cada concepto respeta su propio tope — el simulador lo recorta solo si te pasás.">
          3. Gastos Personales (Deducciones Generales)
        </SectionTitle>
      </Card>

      <Card>
        <h3 className="font-exo font-600 text-ocean text-sm mb-3">Con tope fijo</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Campo
            label="Servicio doméstico"
            tope={fmtMoney(parametros.mni_anual_2025)}
            value={deduccionesGenerales.empleadaDomestica}
            onChange={set('empleadaDomestica')}
            placeholder="Ej: sueldo de la empleada doméstica"
          />
          <Campo
            label="Seguro de vida/retiro"
            tope={fmtMoney(parametros.tope_seguro_vida_2025)}
            value={deduccionesGenerales.seguroVidaRetiro}
            onChange={set('seguroVidaRetiro')}
            placeholder="Ej: prima anual del seguro"
          />
          <Campo
            label="Gastos de sepelio"
            tope={fmtMoney(parametros.tope_gastos_sepelio)}
            value={deduccionesGenerales.gastosSepelio}
            onChange={set('gastosSepelio')}
            placeholder="Ej: gastos de sepelio propio o de familiares"
          />
        </div>
      </Card>

      <Card>
        <h3 className="font-exo font-600 text-ocean text-sm mb-3">Con tope variable (% de la Ganancia Neta)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Campo
              label="Prepaga / honorarios médicos"
              tope={`${parametros.tope_prepaga_pct * 100}% de tu Ganancia Neta`}
              value={deduccionesGenerales.prepagaHonorariosMedicos}
              onChange={set('prepagaHonorariosMedicos')}
              placeholder="Ej: cuota de la prepaga"
            />
            <FormulaTope
              pct={parametros.tope_prepaga_pct}
              gananciaNeta={gananciaNeta}
              valorCargado={deduccionesGenerales.prepagaHonorariosMedicos}
              valorDeducible={generales.prepagaHonorariosMedicos}
            />
          </div>
          <div>
            <Campo
              label="Donaciones"
              tope={`${parametros.tope_donaciones_pct * 100}% de tu Ganancia Neta`}
              value={deduccionesGenerales.donaciones}
              onChange={set('donaciones')}
              placeholder="Ej: donación a un hogar de niños"
            />
            <FormulaTope
              pct={parametros.tope_donaciones_pct}
              gananciaNeta={gananciaNeta}
              valorCargado={deduccionesGenerales.donaciones}
              valorDeducible={generales.donaciones}
            />
          </div>
        </div>
      </Card>

      <StatCard label="Total Deducciones Generales (ya con los topes aplicados)" value={fmtMoney(generales.total)} accent="amber" />
    </div>
  )
}
