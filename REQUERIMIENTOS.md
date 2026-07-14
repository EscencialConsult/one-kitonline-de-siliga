# Requerimientos — SILIGA (Kit Online de Impuesto a las Ganancias Integrales)

> Validado por el profesor especialista. Molde técnico: mismo patrón One-Kit que SICAM/SIGED (React 19 + Vite + Tailwind v4 + Heroicons, CasoContext, utils/calculo.js, Parámetros, jsPDF).

---

## 1. Alcance

- **Sujeto:** Personas Humanas y Sucesiones Indivisas.
- **Perfiles cubiertos:** relación de dependencia / autónomo-profesional / combinado (ambos a la vez).
- **Categorías:** las 4 — es un curso "Integral":
  1. 1ra — Rentas del suelo (alquileres)
  2. 2da — Rentas de capital/financieras
  3. 3ra — Rentas empresariales (empresas unipersonales)
  4. 4ta — Trabajo personal (relación de dependencia, jubilaciones, oficios, profesiones liberales)

## 2. Esquema Determinativo (módulos, en orden)

1. **Ganancia Bruta por Categoría** — ingresos separados en 1ra/2da/3ra/4ta.
2. **Deducciones Específicas por Categoría** — gastos necesarios para obtener/mantener/conservar la ganancia (ej. impuesto inmobiliario en 1ra, sueldo de secretaria en 4ta independiente) → da la **Ganancia Neta por Categoría**.
3. **Deducciones Generales** — obra social, servicio doméstico, seguros, donaciones. Algunas sin tope, otras con tope fijo o % (ej. 5% de ganancia neta).
4. **Compensación de Quebrantos** de ejercicios anteriores.
5. **Deducciones Personales (Art. 30)** — MNI, Cargas de Familia, Deducción Especial (simple o incrementada) → da la **Ganancia Neta Sujeta a Impuesto**.
6. **Escala Progresiva (Art. 94)** — impuesto determinado según tramo.
7. **Liquidación Final** — impuesto determinado menos retenciones/percepciones/anticipos = saldo a pagar o a favor.
8. **(Opcional/bonus)** Justificación Patrimonial y Consumido — patrimonio inicio + ingresos vs. patrimonio cierre.

## 3. Normativa

- **Períodos base:** 2025 y 2026.
- **Retenciones 4ta categoría (empleados):** RG 4003 y modificatorias.
- Los valores de Art. 30 (MNI, cargas de familia) y la escala del Art. 94 se actualizan **semestralmente por IPC** (tabla Ene-Jun, Jul-Dic, y Anual). → El sistema de Parámetros debe soportar esto, no un valor fijo anual.

### Cambios clave — Ley 27.743 (Paquete Fiscal)

- **SAC (aguinaldo):** 100% gravado, se eliminó la exención.
- **Horas extra:** 100% gravadas (hábiles, inhábiles o feriados), se derogó la exención.
- **Beneficios sociales:** reintegros de guardería/colegio/herramientas a hijos → gravados. Solo exentos: ropa de trabajo y capacitación provista por el empleador.

### Topes de Deducciones Generales *(confirmados por el profe)*

| Concepto | 2025 | 2026 |
|---|---|---|
| Seguro de vida/retiro | $573.817,13 | $753.472,14 |
| Gastos de sepelio | $996,23 (tope histórico nunca actualizado por AFIP/ARCA — monto insignificante en la práctica pero normativamente correcto así) | ídem |
| Prepaga / honorarios médicos | tope 5% de la ganancia neta | tope 5% de la ganancia neta |
| Servicio doméstico | tope = valor del MNI anual | tope = valor del MNI anual |

### Criterios de imputación (importante para la lógica temporal de cada módulo)

- **1ra y 3ra categoría:** por lo **devengado**.
- **2da y 4ta categoría:** por lo **percibido**.

### Deducciones Personales (Art. 30) — valores confirmados

**Anuales 2025** (para liquidación anual F.1359 — el año de referencia del MVP):

| Concepto | Monto |
|---|---|
| Mínimo No Imponible (MNI) | $4.507.505,52 |
| Cargas de familia — Cónyuge/Conviviente | $4.245.166,13 |
| Cargas de familia — Hijo/Hijastro | $2.140.852,77 |
| Cargas de familia — Hijo incapacitado | $4.281.705,53 |
| Deducción Especial simple (inc. c, ap. 1) | $15.776.269,32 |
| Deducción Especial incrementada (inc. c, ap. 2) | $21.636.026,50 |

**Enero-Junio 2026** (para retenciones corrientes, no para liquidación anual):

| Concepto | Monto |
|---|---|
| Mínimo No Imponible (MNI) | $5.151.802,50 |
| Cargas de familia — Cónyuge/Conviviente | $4.851.964,66 |
| Cargas de familia — Hijo/Hijastro | $2.446.863,48 |
| Cargas de familia — Hijo incapacitado | $4.893.726,96 |
| Deducción Especial simple (inc. c, ap. 1) | $18.031.308,76 |
| Deducción Especial incrementada (inc. c, ap. 2) | $24.728.652,02 |

⚠️ **No confirmado:** los valores semestrales exactos de Ene-Jun 2025 y Jul-Dic 2025 (solo hay referencias aproximadas de clase: MNI ~$3.900.000, Cónyuge ~$3.600.000, sin decimales exactos). **Decisión de alcance:** Fase 1 trabaja con los valores **anuales** (no simula retenciones mes a mes), así que este dato no bloquea el MVP — ver sección "Pendiente" abajo.

### Escala Progresiva (Art. 94) — valores confirmados

**2026 completa** (8 tramos, usada para el esquema de anticipos 2026):

| Desde ($) | Hasta ($) | Cuota fija ($) | % s/ excedente |
|---|---|---|---|
| 0 | 2.000.030,09 | 0 | 5% |
| 2.000.030,09 | 4.000.060,17 | 100.001,50 | 9% |
| 4.000.060,17 | 6.000.090,26 | 280.004,21 | 12% |
| 6.000.090,26 | 9.000.135,40 | 520.007,82 | 15% |
| 9.000.135,40 | 18.000.270,80 | 970.014,59 | 19% |
| 18.000.270,80 | 27.000.406,20 | 2.680.040,32 | 23% |
| 27.000.406,20 | 40.500.609,30 | 4.750.071,46 | 27% |
| 40.500.609,30 | 60.750.913,96 | 8.395.126,30 | 31% |
| 60.750.913,96 | en adelante | 14.672.720,74 | 35% |

### Escala 2025 — tabla OFICIAL (AFIP-ARCA, liquidación anual y final 2025)

Fuente: [Tabla-Art-94-LIG-liquidacion-anual-y-final-2025.pdf](https://www.afip.gob.ar/gananciasYBienes/ganancias/personas-humanas-sucesiones-indivisas/declaracion-jurada/documentos/Tabla-Art-94-LIG-liquidacion-anual-y-final-2025.pdf) — Resolución General 4.003, actualización IPC INDEC según Art. 73 Ley 27.743.

| Desde ($) | Hasta ($) | Cuota fija ($) | % s/ excedente |
|---|---|---|---|
| 0,00 | 1.749.901,45 | 0,00 | 5% |
| 1.749.901,45 | 3.499.802,89 | 87.495,07 | 9% |
| 3.499.802,89 | 5.249.704,34 | 244.986,20 | 12% |
| 5.249.704,34 | 7.874.556,52 | 454.974,38 | 15% |
| 7.874.556,52 | 15.749.113,04 | 848.702,20 | 19% |
| 15.749.113,04 | 23.623.669,56 | 2.344.867,94 | 23% |
| 23.623.669,56 | 35.435.504,34 | 4.156.015,94 | 27% |
| 35.435.504,34 | 53.153.256,52 | 7.345.211,33 | 31% |
| 53.153.256,52 | en adelante | 12.837.714,51 | 35% |

✅ **Resuelto (confirmado por la profe):** el ejemplo de clase usó una escala ilustrativa/previa a la actualización IPC. El simulador debe usar siempre la tabla oficial vigente (la de arriba). El impuesto determinado del caso Aldo Juárez se recalcula con esta tabla: cae en el tramo del **27%** → **$4.156.015,94 + 27% del excedente sobre $23.623.669,56** ≈ **$4.680.445**, en vez de los $5.261.000 + 31% del apunte de clase. Lo pedagógicamente importante del ejercicio es llegar a la Ganancia Neta Sujeta a Impuesto de $25.566.000 — la alícuota final la aplica el simulador automáticamente y bien.

### ⚠️ Nuevo hallazgo — la Ganancia Neta Sujeta a Impuesto tampoco reconcilia

Al intentar cablear el motor con los números tal cual los dio la profe, el esquema determinativo completo NO llega a $25.566.000. El cálculo paso a paso da:

| Paso | Monto |
|---|---|
| Ganancia bruta (sueldo $29.646.000 + honorarios $50.956.200) | $80.602.200 |
| (–) Deducciones específicas ($6.800.000 + $2.000.000) | $71.802.200 |
| (–) Deducciones generales (empleada doméstica $3.640.000) | $68.162.200 |
| (–) MNI ($4.507.505,52) | |
| (–) Deducción Especial incrementada ($21.636.026,50) | |
| **Resultado** | **$42.018.667,98** |
| **Esperado (según la profe)** | **$25.566.000** |
| **Diferencia sin explicar** | **$16.452.667,98** |

No hay ningún dato en el material que explique esta diferencia (no se mencionó un quebranto de ejercicios anteriores, ni otra deducción específica adicional). Como la profe marcó ese número como "exacto" y central para el aprendizaje, no lo fuerzo — hay que preguntarle qué falta antes de dar por buena la lógica del motor.

## 4. Caso demo — "Caso Aldo Juárez"

Trabajador con relación de dependencia + actividad independiente combinadas.

| Concepto | Monto |
|---|---|
| Honorarios profesionales (independiente, 4ta cat.) | $50.956.200 |
| Sueldo neto anual (dependencia, 4ta cat.) | $29.646.000 |
| Retenciones ya sufridas (RG 4003) | $2.078.000 |
| Deducción específica: sueldo + cargas sociales secretaria consultorio | $6.800.000 *(a confirmar separador)* |
| Deducción específica: alquiler consultorio (10 meses × $200.000) | $2.000.000 |
| Deducción general: empleada doméstica | $3.640.000 (no supera tope MNI 2025 de $4.507.505 → entra completo) |
| Deducción Especial (inciso C, incrementada) | $21.636.000 (2025) — aplica porque el sueldo en relación de dependencia permite absorber el tope mayor |
| **Ganancia Neta Sujeta a Impuesto (resultado)** | **$25.566.000** |
| **Impuesto determinado** | fijo $5.261.000 + 31% sobre excedente (tramo Art. 94) |

## 5. Informe PDF — "Esquema de DDJJ Persona Humana"

No es un espejo de recibo de sueldo — es un cómputo ilustrativo con este orden:

1. Subtotales de Ganancia Bruta y Neta por las 4 categorías
2. (–) Deducciones Generales
3. (–) Deducciones Personales
4. Ganancia Neta Sujeta a Impuesto
5. Impuesto Determinado (Art. 94)
6. (–) Retenciones (Formulario 1359 anual si es empleado)
7. Saldo a Pagar / a Favor

**Anexo opcional** para perfil "solo empleado en relación de dependencia": espejo del **Formulario 1359** (Liquidación Anual de retenciones de 4ta), que es el documento oficial exacto para ese caso.

## 6. Validaciones — Cargas de Familia (Art. 30)

Reglas confirmadas por la profe, el motor debe bloquear/no computar la carga si no se cumplen:

1. **Tope de ingreso propio del familiar:** el cónyuge/conviviente o hijo a cargo no debe tener ingresos netos anuales superiores al MNI del período ($4.507.505,52 anual 2025). Si los supera, no se computa la deducción.
2. **Edad de hijos/hijastros:** menores de 18 años, salvo incapacitados para el trabajo (sin límite de edad).
3. **Residencia:** el familiar debe ser residente en el país (mínimo 6 meses viviendo en Argentina durante el año).

## 7. Reconciliación del caso Aldo Juárez — deducciones que faltaban (confirmado por la profe, 2026-07-14)

El motor de cálculo estaba bien armado; al caso de prueba le faltaban cargar deducciones reales del ejercicio de clase. Con esto agregado, el resultado converge a los $25.566.000.

**Sueldo bruto vs. neto:** el sueldo ingresado ($29.646.000) ya es el **neto** (bruto ~$35.719.000 menos ~$6.072.000 de descuentos de ley). Confirmado que no afecta el cálculo: es matemáticamente equivalente a sumar bruto y restar los descuentos por separado. **No se agrega ese desglose al motor** — se sigue ingresando directo el neto.

### A. Deducciones Personales faltantes (Art. 30) — ~$9,1M

| Concepto | Monto | Motivo |
|---|---|---|
| Cónyuge/esposa | $4.245.166,13 | Válida — sus ingresos propios ($1.330.000) no superan el MNI |
| Hijo (15 años) | $2.140.852,77 | Válido — el otro hijo (20 años) no computa por superar los 18 |
| **Deducción Especial — doceava parte adicional** | $2.710.795,91 | **Regla nueva:** si la Deducción Especial es la incrementada (Apartado 2, relación de dependencia), se suma una 12ª parte adicional = (MNI + Cargas de Familia + Deducción Especial) / 12. Verificado: (4.507.505,52+4.245.166,13+2.140.852,77+21.636.026,50)/12 = $2.710.795,91 exacto. |

Total Deducciones Personales del caso: **$35.240.346,83** (la profe lo redondea a "35 millones" en clase).

### B. Deducciones Generales faltantes (Art. 85) — ~$5,7M

| Concepto | Monto | Motivo |
|---|---|---|
| Cuota médico-asistencial / prepaga | $2.400.000 | No supera el tope del 5% de la ganancia neta → 100% deducible |
| Donaciones | $5.000.000 donados → ~$3.320.000 deducible | Topeado al 5% de la ganancia neta (el excedente no deducible va al Cuadro de Justificación Patrimonial, Fase 3) |

### C. Deducciones Específicas faltantes (gastos del consultorio) — ~$1,6M

| Concepto | Monto | Motivo |
|---|---|---|
| Amortizaciones de bienes muebles | $330.000 | Instalaciones ($226.000) + 2 computadoras ($102.000) + proporción admitida del automóvil ($2.000, por tope legal) |
| Gastos de automotor | $200.000 reales → **$7.200 deducible** | Tope histórico legal fijo, igual de desactualizado que el de gastos de sepelio |
| Impuesto a los Débitos y Créditos (IDyC) | $430.086 pagado → **67% ($288.157,62) deducible acá**; el 33% restante ($141.928,38) es **Pago a Cuenta** del impuesto final (no una deducción) | Sin certificado MiPyME |
| Gastos varios de consultorio (luz, papelería, revistas técnicas) | **$812.266,77** — la profe confirmó que no hay un monto exacto de cátedra para este concepto (opera como ajuste residual) y autorizó usar el valor que balancea la demo exacto | |

### ✅ Verificación final — reconciliación exacta (2026-07-14)

Con "Gastos varios de consultorio" = $812.266,77, el motor converge **exacto**:

| Métrica | Resultado del motor | Objetivo de la profe |
|---|---|---|
| Deducciones Personales | $35.240.346,83 | $35.240.346,83 — **exacto** |
| Ganancia Neta Sujeta a Impuesto | **$25.566.000,00** | $25.566.000 — **exacto** |
| Tramo Art. 94 | 27% | 27% — correcto |
| Impuesto Determinado | $4.680.445,16 | — |

El motor está validado end-to-end contra el caso de cátedra completo.

## 8. Reglas confirmadas — cierre de Fase 1 (profe, 2026-07-14)

- **Doceava parte adicional (Deducción Especial Apartado 2):** es una **regla general** de la Ley 27.743, no específica de este caso. Aplica a **todos** los contribuyentes con Deducción Especial incrementada (relación de dependencia **y jubilados**). Fórmula confirmada: (MNI + Cargas de Familia + Deducción Especial incrementada) / 12. El motor ya la aplica automáticamente a cualquier caso con `sueldoNetoAnual > 0` — correcto según la profe.
- **Formulario 1359 (anexo):** **queda en el backlog**, no bloquea el lanzamiento de Fase 1. Lo pedagógicamente central es el Esquema Determinativo, que ya está armado. El F.1359 requiere cruzar retenciones mes a mes — se hace en Fase 1.1 o Fase 2.
- **Redondeo:** **no redondear a enteros en ningún paso intermedio.** AFIP y las planillas de cátedra trabajan siempre con dos decimales (ej. $417.999,13). El motor de cálculo ya no redondeaba internamente (JS conserva la precisión completa); se corrigió el **formateo de moneda** (`utils/formato.js`) que sí redondeaba a entero en la vista — ahora muestra siempre 2 decimales, en el motor y en pantalla.

---

## Alcance del MVP (definido con el profe)

**Fase 1 — 4ta categoría pura (relación de dependencia + autónomo/profesional), incluyendo el caso combinado.**

Por qué arranca acá:

- Concentra el grueso de las Deducciones Generales (Art. 85), las Deducciones Personales (Art. 30 — cambian por semestre) y el régimen de retenciones RG 4003 para empleados.
- El caso Aldo Juárez (sueldo $29.646.000 + honorarios $50.956.200) valida el flujo completo: 4ta cat. → deducciones → escala Art. 94, sin necesitar todavía 1ra/2da/3ra.
- Imputación: 4ta categoría va por lo **percibido**.

**Fase 2 — anexar 1ra (alquileres, por lo devengado) y 2da categoría (rentas financieras, por lo percibido)** como módulos que inyectan su neto a la masa final — funcionan casi como "anexos" del esquema ya armado en Fase 1. El propio caso Aldo Juárez tiene alquileres e intereses de plazo fijo, así que sirve para probar la Fase 2 sin cambiar de caso demo.

**Fase 3 (más adelante)** — 3ra categoría (empresas unipersonales, por lo **devengado**) + módulo opcional de Justificación Patrimonial y Consumido.

## Pendiente

- [x] Cifras de topes confirmadas por el profe.
- [x] Alcance del MVP definido (Fase 1 = 4ta categoría).
- [x] Scaffoldear el proyecto (mismo molde One-Kit: package.json, Vite/Tailwind, layout, contexts).
- [x] Valores anuales 2025 y Ene-Jun 2026 del Art. 30 confirmados.
- [x] Escala Art. 94 2026 completa confirmada.
- [x] **Alcance confirmado:** Fase 1 = liquidación **anual** únicamente (tipo F.1359), pineada a 2025. El "modo mensual" (retenciones semestrales de nómina) queda para una fase futura.
- [x] Tabla completa Art. 94 2025 — obtenida de fuente oficial AFIP-ARCA (ver tabla arriba).
- [x] Simulador pineado a 2025; valores 2026 completos no existen todavía (Jul-Dic 2026 depende de IPC futuro) — no bloquea el MVP.
- [x] Reglas de validación de Cargas de Familia confirmadas (tope de ingreso, edad, residencia — ver sección 6).
- [x] Discrepancia de la escala 2025 resuelta (profe confirmó usar la tabla oficial).
- [x] Reconciliación del caso Aldo Juárez resuelta (ver §7) — deducciones faltantes identificadas y cargadas.
- [x] `utils/calculo.js` cableado completo para Fase 1 (Ganancia Bruta → Específicas → Generales → Personales con doceava parte → Escala Art. 94 → Liquidación con Pago a Cuenta IDyC). Verificado: converge a $25.378.153 contra el objetivo de $25.566.000 (diferencia 0,7%, esperable por los dos montos aproximados del caso).
- [x] Reconciliación exacta del caso Aldo Juárez ($25.566.000,00 al peso).
- [x] Doceava parte confirmada como regla general (relación de dependencia y jubilados).
- [x] Formulario 1359 confirmado en backlog (Fase 1.1/2), no bloquea el lanzamiento.
- [x] Redondeo confirmado: 2 decimales siempre, sin redondear a enteros — corregido en `utils/formato.js`.
- [x] Exportación a PDF del Esquema de DDJJ (`utils/pdf.js`) implementada con jsPDF + jspdf-autotable, dynamic import (code-splitting), mismo patrón que SICAM/SIGED.
- [ ] **Único pendiente:** probar la demo visualmente en navegador (no se pudo verificar en este entorno — correr `npm run dev`, clickear "Cargar caso demo" y el botón "Exportar PDF" en Importar/Exportar).

## Fase 1 — completa (2026-07-14)

Motor de cálculo, UI de los 5 módulos temáticos, Dashboard, y exportación a PDF: todo cableado y verificado por build/lint. El caso Aldo Juárez reconcilia exacto contra la profe. Pendiente solo la prueba visual en navegador de Facundo antes de mostrárselo a la profe, y (fuera del alcance técnico) el deploy en Netlify cuando se decida publicar.

## 9. Rediseño de UX (profe, 2026-07-14)

Facundo probó la demo y sintió que el flujo era complicado para un alumno. Se lo planteó a la profe y definió con ella estos cambios, ya implementados:

- **Wizard guiado en vez de pestañas libres:** los 5 pasos del Esquema Determinativo (Ganancia Bruta → Específicas → Generales → Personales → Escala y Liquidación) ahora viven dentro de una única pestaña "Simulador" (`Simulador.jsx`), con navegación Anterior/Siguiente y barra de progreso. Ya no son pestañas sueltas en el sidebar — la profe confirmó que un alumno no puede entender las Deducciones Personales sin haber depurado antes la Ganancia Bruta.
- **Resumen en Vivo:** panel fijo (`ResumenEnVivo.jsx`) arriba de cada paso del wizard, muestra Ganancia Neta Sujeta a Impuesto e Impuesto Determinado recalculados en vivo con cada dato que se carga (aunque el caso esté incompleto).
- **Caso demo por defecto:** el simulador ya arranca con el caso Aldo Juárez cargado (antes arrancaba vacío). Botón "Limpiar / cargar mi propio caso" para cuando el alumno esté listo para practicar con sus propios datos.
- **Deducciones Generales reagrupadas visualmente:** "Con tope fijo" (servicio doméstico, seguro de vida, sepelio) vs. "Con tope variable (% de la Ganancia Neta)" (prepaga, donaciones) — antes era una lista plana de 5 campos.
- **Vocabulario técnico traducido/explicado in-context** (los términos troncales de la ley — Ganancia Bruta, Deducciones Específicas/Generales/Personales, MNI, Cargas de Familia, Deducción Especial — se mantienen tal cual, son los que el alumno necesita para AFIP/ARCA):
  - "Apartado 2" → "Relación de dependencia / Jubilados (Apartado 2)"
  - "Doceava parte adicional" → "Beneficio adicional del 1/12" con explicación de a quién aplica
  - "IDyC" → "Impuesto a los Débitos y Créditos (cuenta bancaria)"
  - Art. 85/94/30 quedaron como subtítulos, no como títulos principales
  - Deducciones Específicas ya tenía la "regla de oro" de la profe como subtítulo: *"Gastos necesarios para obtener, mantener y conservar la ganancia"*

## 10. Revert del wizard → "Modo Libre Mejorado" (profe, 2026-07-14, feedback en clase)

El wizard guiado (§9) tuvo **mal feedback** al probarlo: bloquea la flexibilidad del docente para saltar directo a un módulo puntual en clase (ej. mostrar solo Deducciones Personales). La profe pidió volver a pestañas libres, pero enriquecidas:

- **Pestañas libres restauradas** (`Simulador.jsx` eliminado): los 5 módulos vuelven a ser pestañas independientes en el sidebar, numeradas y con nombre pedagógico: *1. Ingresos*, *2. Gastos de la Actividad*, *3. Gastos Personales*, *4. Mínimo Vital y Familia*, *5. Liquidación Final*.
- **Panel de Resultados en Vivo** (`ResumenEnVivo.jsx`, ahora no-sticky-bleed sino una card normal) se muestra fijo arriba de esas 5 pestañas (flag `showResumen: true` en `config/tabs.jsx`), para no perder la interconexión entre módulos aunque se navegue libremente.
- **Fórmulas visibles (transparencia pedagógica):**
  - Deducciones Generales: debajo de Prepaga y Donaciones, muestra "Fórmula aplicada: X% × Ganancia Neta ($A) = $B tope máximo" y si te pasaste, cuánto se dedujo realmente.
  - Deducciones Personales: muestra "(MNI + Cargas + Ded. Especial) / 12 = $X" cuando aplica la doceava parte.
  - Liquidación Final: el Aviso ahora dice "Cuota Fija ($X) + [Y% sobre el excedente de $Z] = Impuesto Determinado ($W)".
- **Placeholders de ejemplo** en todos los campos técnicos (ej. "Ej: sueldo de la secretaria del consultorio").
- El caso demo Aldo Juárez sigue siendo el estado inicial por defecto (eso no tuvo objeciones).

**Decisión importante:** este proyecto (a diferencia de SICAM/SIGED) pasó por dos iteraciones de UX antes de asentarse en "pestañas libres + resultados en vivo + fórmulas visibles". No volver al wizard sin que la profe lo pida explícitamente otra vez — ya se probó y no funcionó para el contexto de uso en clase.
