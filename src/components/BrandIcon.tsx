import { ICON_PATHS, ICON_VIEWBOX } from '../brand/paths'

/** Símbolo da Clarê, desenhado com os vetores originais. */
export function BrandIcon({ size = 32, color = 'var(--acc)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox={ICON_VIEWBOX} aria-label="Clarê" role="img">
      {ICON_PATHS.map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
    </svg>
  )
}
