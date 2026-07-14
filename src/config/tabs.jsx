import {
  HomeIcon,
  BookOpenIcon,
  BanknotesIcon,
  ReceiptPercentIcon,
  UserGroupIcon,
  ScaleIcon,
  ClipboardDocumentCheckIcon,
  Cog6ToothIcon,
  ArrowDownTrayIcon,
} from '@heroicons/react/24/outline'

import Dashboard from '../components/modules/Dashboard'
import ManualUso from '../components/modules/ManualUso'
import ModGananciaBruta from '../components/modules/ModGananciaBruta'
import ModDeduccionesEspecificas from '../components/modules/ModDeduccionesEspecificas'
import ModDeduccionesGenerales from '../components/modules/ModDeduccionesGenerales'
import ModDeduccionesPersonales from '../components/modules/ModDeduccionesPersonales'
import ModEscalaLiquidacion from '../components/modules/ModEscalaLiquidacion'
import Checklist from '../components/modules/Checklist'
import Parametros from '../components/modules/Parametros'
import ImportExport from '../components/modules/ImportExport'

/**
 * Fuente única de verdad de la navegación One-Kit — Fase 1 (4ta categoría).
 * Ver REQUERIMIENTOS.md para el esquema determinativo completo.
 *
 * "Modo Libre Mejorado" (decisión de la profe, 2026-07-14): pestañas libres
 * (no wizard) para que el docente pueda saltar directo a un módulo en clase,
 * pero numeradas para que el alumno entienda el orden lógico, con un panel
 * de Resultados en Vivo (`showResumen: true`) que no se pierde al navegar.
 *
 * `mobile: true` → aparece también en la barra inferior móvil.
 * `core: true`   → bloque fijo del molde (no temático).
 */
export const TABS = [
  { id: 'inicio', label: 'Inicio', short: 'Inicio', icon: HomeIcon, Component: Dashboard, mobile: true },
  { id: 'manual', label: 'Cómo usar', short: 'Ayuda', icon: BookOpenIcon, Component: ManualUso },
  {
    id: 'bruta',
    label: '1. Ingresos',
    short: 'Ingresos',
    icon: BanknotesIcon,
    Component: ModGananciaBruta,
    mobile: true,
    showResumen: true,
  },
  {
    id: 'especificas',
    label: '2. Gastos de la Actividad',
    short: 'Gastos act.',
    icon: ReceiptPercentIcon,
    Component: ModDeduccionesEspecificas,
    mobile: true,
    showResumen: true,
  },
  {
    id: 'generales',
    label: '3. Gastos Personales',
    short: 'Gastos pers.',
    icon: ReceiptPercentIcon,
    Component: ModDeduccionesGenerales,
    mobile: true,
    showResumen: true,
  },
  {
    id: 'personales',
    label: '4. Mínimo Vital y Familia',
    short: 'Mín. vital',
    icon: UserGroupIcon,
    Component: ModDeduccionesPersonales,
    mobile: true,
    showResumen: true,
  },
  {
    id: 'escala',
    label: '5. Liquidación Final',
    short: 'Liquid.',
    icon: ScaleIcon,
    Component: ModEscalaLiquidacion,
    showResumen: true,
  },
  { id: 'checklist', label: 'Checklist', short: 'Check', icon: ClipboardDocumentCheckIcon, Component: Checklist, core: true },
  { id: 'parametros', label: 'Parámetros', short: 'Param.', icon: Cog6ToothIcon, Component: Parametros, core: true, mobile: true },
  { id: 'datos', label: 'Importar / Exportar', short: 'Datos', icon: ArrowDownTrayIcon, Component: ImportExport, core: true },
]

export const SEPARATORS_AFTER = new Set(['escala', 'parametros'])
