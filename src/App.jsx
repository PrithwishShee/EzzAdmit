import React, { useState, useRef } from 'react'
import FileUploader from './components/FileUploader'
import CardPreview from './components/CardPreview'
import { parseExcelToJson } from './utils/excel'
import { exportPagesToPDF } from './utils/pdfExport'

function App() {
  const [students, setStudents] = useState([])
  const [error, setError] = useState(null)
  const previewRef = useRef(null)

  const handleFile = async (file) => {
    setError(null)
    try {
      const rows = await parseExcelToJson(file)
      setStudents(rows)
    } catch (err) {
      console.error(err)
      setError('Failed to parse file. Make sure it is a valid .xlsx file.')
    }
  }

  const handleDownloadPDF = async () => {
    // Programmatic export using html2canvas + jsPDF
    if (!previewRef.current) return
    try {
      await exportPagesToPDF(previewRef.current, students)
    } catch (err) {
      console.error(err)
      alert('Failed to generate PDF: ' + err.message)
    }
  }

  const handlePrint = () => {
    // Open print dialog; print CSS will format pages
    window.print()
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-primary mb-1">Admit Card Generator</h1>
          <p className="text-sm text-gray-600">Upload an Excel file (.xlsx), preview admit cards and export as PDF (3 per A4).</p>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <FileUploader onFile={handleFile} />
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm no-print">
              <h2 className="text-sm font-medium mb-2">Export</h2>
              <p className="text-xs text-gray-500 mb-3">Choose how you want to export the admit cards.</p>
              <div className="flex gap-2">
                <button
                  className="px-3 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition"
                  onClick={handleDownloadPDF}
                  aria-label="Download PDF"
                >
                  Download PDF
                </button>
                <button
                  className="px-3 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50 transition"
                  onClick={handlePrint}
                  aria-label="Open Print Dialog"
                >
                  Open Print Dialog
                </button>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <h3 className="text-sm font-medium">Info</h3>
              <ul className="text-xs text-gray-600 mt-2 list-disc ml-5 space-y-1">
                <li>Excel: first sheet is used.</li>
                <li>Columns normalized case-insensitive to: name, roll, dob, class, photo</li>
                <li>Photo can be HTTP(S) URL, data URL, or filename string (see README).</li>
              </ul>
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}
          </div>

          <div className="md:col-span-2">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <h2 className="text-sm font-medium mb-3">Preview</h2>
              <div className="text-xs text-gray-500 mb-4">Screen preview (responsive). Actual PDF/print will be formatted to A4 with 3 cards per page.</div>

              <div ref={previewRef}>
                <CardPreview students={students} />
              </div>

              {students.length === 0 && (
                <div className="text-center p-8 text-gray-400">Upload a sample Excel to preview admit cards.</div>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-gray-500">
          Generated with ❤️ — minimal, accessible, responsive.
        </footer>
      </div>
    </div>
  )
}

export default App
