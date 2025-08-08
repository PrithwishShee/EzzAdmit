import React from 'react'
import placeholderAvatar from '../utils/placeholderAvatar'

/**
 * AdmitCard component:
 * Presents student's admit card UI.
 * - student: object with name, roll, dob, class, photo
 * - screen: boolean; when true we use a more compact layout for screen preview
 *
 * Note: image src may be a URL, data URL, or filename string. If filename only,
 * the app cannot resolve to a file unless you implement a zip mapping. See README.
 */
export default function AdmitCard({ student = {}, screen = false }) {
  const { name = '', roll = '', dob = '', class: cls = student.className || '', photo } = student

  // Determine image src. If it's falsy, we'll show placeholder.
  const imgSrc = photo && typeof photo === 'string' ? photo : null

  return (
    <div className={`flex gap-3 items-center h-full ${screen ? 'p-3' : 'p-4'}`}>
      <div className="flex-shrink-0">
        {imgSrc ? (
          // Image can be an HTTP(S) URL or data URL (base64). NOTE: remote images may fail due to CORS.
          <img
            src={imgSrc}
            alt={`Photo of ${name || 'Student'}`}
            className="w-20 h-24 object-cover rounded-md border"
            onError={(e) => {
              // If image fails to load, fallback to placeholder
              e.currentTarget.onerror = null
              e.currentTarget.src = placeholderAvatar
            }}
          />
        ) : (
          <img src={placeholderAvatar} alt="placeholder avatar" className="w-20 h-24 object-cover rounded-md border" />
        )}
      </div>

      <div className="flex-1">
        <h3 className="text-sm font-semibold text-primary">{name || '—'}</h3>
        <div className="text-xs text-gray-600 mt-1">
          <div><span className="font-medium">Roll:</span> {roll || '—'}</div>
          <div><span className="font-medium">Class:</span> {cls || '—'}</div>
          <div><span className="font-medium">DOB:</span> {dob || '—'}</div>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          <div>Exam: Semester Exam</div>
          <div className="mt-1 text-[10px] text-gray-400">This admit card is auto-generated. Verify details before printing.</div>
        </div>
      </div>
    </div>
  )
}
