import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { fmtMoney } from './formato'

/** Genera y descarga el PDF del Esquema de DDJJ Persona Humana (ver REQUERIMIENTOS.md §5). */
export function exportarEsquemaDDJJPDF(computo) {
  const doc = new jsPDF()
  const M = 14

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(15)
  doc.text('Esquema de DDJJ Persona Humana', M, 18)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(90)
  doc.text('Impuesto a las Ganancias · Liquidación anual 2025 · 4ta categoría', M, 26)
  doc.setTextColor(0)

  const filas = [
    ['Ganancia Bruta (4ta categoría)', fmtMoney(computo.gananciaBruta)],
    ['(–) Deducciones Específicas', `(${fmtMoney(computo.deduccionesEspecificas)})`],
    ['Ganancia Neta (4ta categoría)', fmtMoney(computo.gananciaNeta)],
    ['(–) Deducciones Generales', `(${fmtMoney(computo.generales.total)})`],
    ['(–) Deducciones Personales', `(${fmtMoney(computo.personales.total)})`],
    ['Ganancia Neta Sujeta a Impuesto', fmtMoney(computo.gananciaNetaSujetaAImpuesto)],
    [`Impuesto Determinado (Art. 94 — tramo ${(computo.tramo.porcentaje * 100).toFixed(0)}%)`, fmtMoney(computo.impuestoDeterminado)],
    ['(–) Retenciones sufridas (RG 4003)', `(${fmtMoney(computo.retenciones)})`],
    ['(–) Pago a Cuenta (33% IDyC)', `(${fmtMoney(computo.pagoACuenta)})`],
    [computo.saldo >= 0 ? 'Saldo a Pagar' : 'Saldo a Favor', fmtMoney(Math.abs(computo.saldo))],
  ]

  autoTable(doc, {
    startY: 33,
    head: [['Concepto', 'Monto']],
    body: filas,
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [225, 123, 215], textColor: 255 }, // rosa One
    columnStyles: { 1: { halign: 'right', cellWidth: 45 } },
    theme: 'striped',
  })

  let y = doc.lastAutoTable.finalY + 10

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('Detalle de Deducciones Personales', M, y)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  y += 6
  doc.text(`Mínimo No Imponible: ${fmtMoney(computo.personales.mni)}`, M, y)
  y += 5
  doc.text(`Cargas de Familia: ${fmtMoney(computo.personales.cargasFamilia)}`, M, y)
  y += 5
  doc.text(`Deducción Especial: ${fmtMoney(computo.personales.deduccionEspecial)}`, M, y)
  y += 5
  doc.text(`Doceava parte adicional (Apartado 2): ${fmtMoney(computo.personales.doceavaParte)}`, M, y)

  doc.setFontSize(7)
  doc.setTextColor(130)
  doc.text(
    'Documento educativo y orientativo — SILIGA (Ganancias Integrales) · Escencial. Sujeto a revisión profesional. No reemplaza la liquidación oficial ante AFIP-ARCA.',
    M,
    287,
  )

  doc.save('esquema-ddjj-ganancias.pdf')
}
