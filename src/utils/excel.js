import * as XLSX from 'xlsx'

/**
 * parseExcelToJson(file)
 * - Reads an Excel file (Blob/File) client-side using SheetJS (xlsx)
 * - Converts first sheet to JSON
 * - Normalizes column names case-insensitively to keys: name, roll, dob, class, photo
 *
 * Returns: Array of student objects.
 *
 * Note: We use FileReader to load file as ArrayBuffer then SheetJS to parse.
 */
export async function parseExcelToJson(file) {
  if (!file) throw new Error('No file supplied')

  const data = await file.arrayBuffer()
  const workbook = XLSX.read(data, { type: 'array' })
  const firstSheetName = workbook.SheetNames[0]
  if (!firstSheetName) return []

  const worksheet = workbook.Sheets[firstSheetName]
  // SheetJS utility: convert to JSON, with raw values
  const raw = XLSX.utils.sheet_to_json(worksheet, { defval: '' })

  // Normalize keys: produce name, roll, dob, class, photo
  const normalized = raw.map((row) => {
    const out = { name: '', roll: '', dob: '', class: '', photo: '' }

    Object.keys(row).forEach((key) => {
      const lower = key.trim().toLowerCase()
      const val = row[key]
      // handle common synonyms
      if (['name', 'student name', 'full name'].includes(lower)) out.name = String(val || '').trim()
      else if (['roll', 'roll no', 'roll number', 'rollno', 'roll_number'].includes(lower)) out.roll = String(val || '').trim()
      else if (['dob', 'date of birth'].includes(lower)) out.dob = String(val || '').trim()
      else if (['class', 'std', 'grade'].includes(lower)) out.class = String(val || '').trim()
      else if (['photo', 'image', 'picture'].includes(lower)) out.photo = String(val || '').trim()
      else {
        // unknown column - ignore or you could attach to out.extra
      }
    })

    return out
  })

  return normalized
}
