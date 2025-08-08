/**
 * Exports a small data URL SVG used as a placeholder avatar.
 * Keeps project self-contained and avoids network calls.
 */
const svg = encodeURIComponent(`
<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 24 24' fill='none' stroke='%238b8f98' stroke-width='1.5'>
  <rect x='1' y='1' width='22' height='22' rx='4' fill='%23f3f4f6' stroke='none'/>
  <circle cx='12' cy='9' r='3.2' fill='%23e6e9ee' />
  <path d='M5.5 20c1.5-3 4.5-4.4 6.5-4.4s5 1.4 6.5 4.4' fill='%23e6e9ee' />
</svg>
`)

export default `data:image/svg+xml;utf8,${svg}`
