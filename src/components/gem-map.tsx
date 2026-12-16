import type { Copy } from '@/content/copy'
import { facets } from './gem-map-data'

const colour: Record<string, string> = {
  l0: '#1735ad', l1: '#1c41c4', l2: '#264fd3', l3: '#3a69e2', l4: '#6193f0',
  n0: '#e9a91c', n1: '#f3bd3b', n2: '#fbd46d', o0: '#e9a91c', o1: '#f3bd3b', o2: '#fbd46d',
}

// The arrow from the logo, drawn as a curve that thickens from Nigeria to Muscat.
const A = [268, 338], C = [585, 455], B = [722, 236]
function arrow() {
  const left: string[] = [], right: string[] = []
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t
    const x = u * u * A[0] + 2 * u * t * C[0] + t * t * B[0]
    const y = u * u * A[1] + 2 * u * t * C[1] + t * t * B[1]
    const dx = 2 * u * (C[0] - A[0]) + 2 * t * (B[0] - C[0])
    const dy = 2 * u * (C[1] - A[1]) + 2 * t * (B[1] - C[1])
    const l = Math.hypot(dx, dy), w = 1.5 + 10 * t
    left.push(`${(x - (dy / l) * w).toFixed(1)} ${(y + (dx / l) * w).toFixed(1)}`)
    right.unshift(`${(x + (dy / l) * w).toFixed(1)} ${(y - (dx / l) * w).toFixed(1)}`)
  }
  const l = Math.hypot(B[0] - C[0], B[1] - C[1]), ux = (B[0] - C[0]) / l, uy = (B[1] - C[1]) / l
  const p = (f: number, s: number) => `${(B[0] + ux * f - uy * s).toFixed(1)} ${(B[1] + uy * f + ux * s).toFixed(1)}`
  return `M${left.join('L')}L${p(-4, 27)}L${p(46, 0)}L${p(-4, -27)}L${right.join('L')}Z`
}

export function GemMap({ t }: { t: Copy['hero'] }) {
  return (
    <svg className="gem" viewBox="10 24 900 776" role="img" aria-label={t.map}>
      <defs>
        <mask id="draw" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="800">
          <path className="gem-draw" pathLength={1} d={`M${A.join(' ')}Q${C.join(' ')} ${B.join(' ')}L760 170`} fill="none" stroke="#fff" strokeWidth="90" />
        </mask>
      </defs>
      {Object.entries(facets).map(([k, d]) => (
        <path key={k} d={d} fill={colour[k]} stroke={colour[k]} strokeWidth=".7" />
      ))}
      <path d={arrow()} mask="url(#draw)" fill="#d0142c" stroke="#fff" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke" />
      <g className="gem-label">
        <text x="210" y="428" textAnchor="middle">{t.nigeria}</text>
        <text x="815" y="282" textAnchor="middle">{t.muscat}</text>
        <text x="815" y="314" textAnchor="middle" className="gem-sub">{t.head}</text>
      </g>
    </svg>
  )
}
