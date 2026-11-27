/** Eight-point atomic starburst. Use as a marker before a section title or in an empty state. Color comes from currentColor. */
export function Starburst({ size = 18, className = '' }: { size?: number; className?: string }) {
  const pts = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 14
    const a = (Math.PI / 8) * i - Math.PI / 2
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true" fill="currentColor">
      <polygon points={pts} />
    </svg>
  )
}
