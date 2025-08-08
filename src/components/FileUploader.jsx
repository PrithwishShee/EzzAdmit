import React, { useRef } from 'react'

/**
 * FileUploader - simple file input component with visual drop area.
 * Emits file object to parent via onFile(file).
 */
export default function FileUploader({ onFile }) {
  const inputRef = useRef(null)

  const handleChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    onFile(file)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) onFile(file)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  return (
    <div>
      <label className="block text-sm font-medium mb-2">Upload Excel (.xlsx)</label>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="flex items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-gray-300 transition bg-white"
        onClick={() => inputRef.current.click()}
      >
        <div className="text-center">
          <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          <p className="mt-2 text-sm text-gray-600">Drop .xlsx file here or click to select</p>
          <p className="mt-1 text-xs text-gray-400">First sheet will be parsed. Columns: name, roll, dob, class, photo (optional)</p>
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
        className="hidden"
        onChange={handleChange}
        aria-label="Upload Excel file"
      />
    </div>
  )
}
