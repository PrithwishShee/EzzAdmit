import React from 'react'
import AdmitCard from './AdmitCard'

/**
 * CardPreview
 * - Shows a responsive grid of admit cards for screen preview.
 * - Also renders hidden print pages (visible in print) that will be formatted by CSS.
 *
 * The print pages are structured as groups of 3 cards each inside .print-page
 * so both programmatic PDF and browser print can take the exact layout.
 */
export default function CardPreview({ students = [] }) {
  // chunk students into groups of 3 for page grouping
  const pages = []
  for (let i = 0; i < students.length; i += 3) {
    pages.push(students.slice(i, i + 3))
  }

  return (
    <div className="space-y-6">
      {/* Screen preview grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {students.map((s, idx) => (
          <div key={idx} className="admit-card-screen">
            <AdmitCard student={s} screen />
          </div>
        ))}
      </div>

      {/* Print pages - these will be used during PDF export and printing */}
      <div className="hidden print:block">
        {pages.map((pg, pIdx) => (
          <div key={pIdx} className="print-page page-container bg-white shadow-md rounded-sm mx-auto mb-4">
            {pg.map((student, idx) => (
              <div key={idx} className="admit-card-print bg-white rounded-md shadow-sm p-3 m-0">
                <AdmitCard student={student} />
              </div>
            ))}
            {/* If last page has less than 3 cards, fill blanks to keep spacing consistent */}
            {pg.length < 3 &&
              Array.from({ length: 3 - pg.length }).map((_, i) => (
                <div key={'empty-'+i} className="admit-card-print bg-white rounded-md p-3 m-0 invisible"></div>
              ))}
          </div>
        ))}
      </div>

      {/* Also render print pages in-screen as visible blocks (so html2canvas can capture them).
          They are visible on screen (not just print) by not being hidden; we'll set a small border for screen capture */}
      <div className="space-y-6">
        {pages.map((pg, pIdx) => (
          <div key={'vis-'+pIdx} className="print-page page-container bg-white shadow-md rounded-sm mx-auto mb-4">
            {pg.map((student, idx) => (
              <div key={idx} className="admit-card-print bg-white rounded-md shadow-sm p-3 m-0">
                <AdmitCard student={student} />
              </div>
            ))}
            {pg.length < 3 &&
              Array.from({ length: 3 - pg.length }).map((_, i) => (
                <div key={'emptyvis-'+i} className="admit-card-print bg-white rounded-md p-3 m-0 invisible"></div>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}
