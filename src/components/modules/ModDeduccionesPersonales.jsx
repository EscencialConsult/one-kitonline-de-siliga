import { useMemo } from 'react'
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useCaso } from '../../context/CasoContext'
import { useParametros } from '../../hooks/useParametros'
import { Card, SectionTitle } from '../shared/Card'
import StatCard from '../shared/StatCard'
import AlertBadge from '../shared/AlertBadge'
import { fmtMoney, num } from '../../utils/formato'
import { calcularDeduccionesPersonales, esCargaValida } from '../../utils/calculo'

export default function ModDeduccionesPersonales() {
  const caso = useCaso()
  const { parametros } = useParametros()
  const { cargasFamilia, addCargaFamilia, updateCargaFamilia, removeCargaFamilia, sueldoNetoAnual } = caso

  const personales = useMemo(() => calcularDeduccionesPersonales(caso, parametros), [caso, parametros])

  return (
    <div className="space-y-5">
      <Card>
        <SectionTitle sub="Mínimo No Imponible, Cargas de Familia y Deducción Especial (simple o incrementada).">
          4. Mínimo Vital y Familia (Deducciones Personales)
        </SectionTitle>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Mínimo No Imponible" value={fmtMoney(personales.mni)} accent="cyan" />
        <StatCard
          label="Deducción Especial"
          value={fmtMoney(personales.deduccionEspecial)}
          hint={
            num(sueldoNetoAnual) > 0
              ? 'Incrementada — Relación de dependencia / Jubilados (Apartado 2)'
              : 'Simple (solo autónomo)'
          }
          accent="ocean"
        />
        <StatCard
          label="Beneficio adicional del 1/12"
          value={fmtMoney(personales.doceavaParte)}
          hint="Solo para empleados/jubilados (Apartado 2)"
          accent="amber"
        />
      </div>

      {personales.doceavaParte > 0 && (
        <p className="text-[11px] text-mute -mt-3">
          Fórmula Beneficio Apartado 2: (MNI {fmtMoney(personales.mni)} + Cargas{' '}
          {fmtMoney(personales.cargasFamilia)} + Ded. Especial {fmtMoney(personales.deduccionEspecial)}) / 12 ={' '}
          <span className="text-ink-soft">{fmtMoney(personales.doceavaParte)}</span>
        </p>
      )}

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-exo font-600 text-ocean text-sm">Cargas de Familia</h3>
          <button
            type="button"
            onClick={addCargaFamilia}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-cyan/40 text-cyan hover:bg-cyan/10"
          >
            <PlusIcon className="h-4 w-4" />
            Agregar
          </button>
        </div>

        {cargasFamilia.length === 0 ? (
          <p className="text-sm text-mute">Sin cargas de familia cargadas.</p>
        ) : (
          <div className="space-y-3">
            {cargasFamilia.map((c) => {
              const valida = esCargaValida(c, parametros)
              return (
                <div key={c.id} className="rounded-lg border border-line p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <AlertBadge status={valida ? 'ok' : 'alert'}>
                      {valida ? 'Computable' : 'No computable'}
                    </AlertBadge>
                    <button
                      type="button"
                      onClick={() => removeCargaFamilia(c.id)}
                      className="text-mute hover:text-alert"
                      aria-label="Quitar carga"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <label className="block">
                      <span className="text-xs text-mute">Tipo</span>
                      <select
                        value={c.tipo}
                        onChange={(e) => updateCargaFamilia(c.id, 'tipo', e.target.value)}
                        className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60"
                      >
                        <option value="conyuge">Cónyuge/conviviente</option>
                        <option value="hijo">Hijo/hijastro</option>
                      </select>
                    </label>

                    {c.tipo === 'hijo' && (
                      <label className="block">
                        <span className="text-xs text-mute">Edad</span>
                        <input
                          type="number"
                          value={c.edad}
                          onChange={(e) => updateCargaFamilia(c.id, 'edad', e.target.value)}
                          className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60"
                        />
                      </label>
                    )}

                    <label className="block">
                      <span className="text-xs text-mute">Ingreso propio anual</span>
                      <input
                        type="number"
                        value={c.ingresoPropio}
                        onChange={(e) => updateCargaFamilia(c.id, 'ingresoPropio', e.target.value)}
                        placeholder="0 si no tiene ingresos propios"
                        className="mt-1 w-full rounded-lg bg-line-soft border border-line px-3 py-2 text-sm text-ink outline-none focus:border-cyan/60 placeholder:text-mute/40"
                      />
                    </label>

                    <label className="flex items-end gap-2 pb-2">
                      <input
                        type="checkbox"
                        checked={c.residente}
                        onChange={(e) => updateCargaFamilia(c.id, 'residente', e.target.checked)}
                        className="h-4 w-4 accent-cyan"
                      />
                      <span className="text-xs text-mute">Residente en el país</span>
                    </label>

                    {c.tipo === 'hijo' && (
                      <label className="flex items-end gap-2 pb-2">
                        <input
                          type="checkbox"
                          checked={c.incapacitado}
                          onChange={(e) => updateCargaFamilia(c.id, 'incapacitado', e.target.checked)}
                          className="h-4 w-4 accent-cyan"
                        />
                        <span className="text-xs text-mute">Incapacitado (sin límite de edad)</span>
                      </label>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>

      <StatCard label="Total Deducciones Personales" value={fmtMoney(personales.total)} accent="amber" />
    </div>
  )
}
