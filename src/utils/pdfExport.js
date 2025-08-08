import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

/**
 * exportPagesToPDF(container, students)
 * - container: DOM node that contains sequential .print-page nodes (each page sized to A4)
 * - We capture each .print-page with html2canvas and add it to jsPDF A4 pages.
 *
 * Important notes & considerations:
 * - We ensure each canvas image is scaled to A4 dimensions (210 x 297 mm).
 * - jsPDF uses units (we use 'mm').
 * - html2canvas returns pixels; we compute DPI scaling by using the canvas width / A4 px target.
 * - We set useCORS: true in html2canvas to attempt to load cross-origin images; still, remote images may fail due to CORS.
 */

function mmToPx(mm, dpi = 96) {
  // mm -> inches -> px
  return Math.round((mm / 25.4) * dpi)
}

export async function exportPagesToPDF(container, students = []) {
  // Find pages inside container. We expect each page to have class 'print-page'
  const pages = Array.from(container.querySelectorAll('.print-page'))

  if (pages.length === 0) {
    throw new Error('No pages found to export. Make sure the preview is rendered.')
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  // For print quality, set html2canvas scale
  const scale = 2

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i]

    // Use html2canvas to capture the page node
    const canvas = await html2canvas(page, {
      scale,
      useCORS: true,
      allowTaint: false,
      logging: false
    })

    const imgData = canvas.toDataURL('imagePNG', 1.0)

    // Add image to PDF sized to A4 (210 x 297 mm)
    // jsPDF addImage expects width/height in PDF units (mm)
    const pageWidth = 210
    const pageHeight = 297

    if (i > 0) pdf.addPage()

    pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight)
  }

  // Save
  pdf.save('admit-cards.pdf')
}
