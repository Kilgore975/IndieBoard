import { TYPE_COLORS, TYPE_LABELS } from '../../lib/constants'
import type { ObjectType } from '../../lib/types'

const ORDER: ObjectType[] = [
  'character',
  'item',
  'location',
  'mechanic',
  'quest',
  'audio',
  'art_reference',
  'lore',
  'level',
  'custom',
]

export function MapLegend({ enabledTypes }: { enabledTypes: Set<ObjectType> }) {
  return (
    <div className="pointer-events-none absolute bottom-6 right-6 z-10 max-w-[200px] rounded-xl border border-white/[0.08] bg-gf-surface/95 p-3 shadow-xl backdrop-blur-sm">
      <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
        Types
      </p>
      <ul className="space-y-1.5">
        {ORDER.map((t) => {
          if (!enabledTypes.has(t)) return null
          const c = TYPE_COLORS[t]
          return (
            <li key={t} className="flex items-center gap-2 font-mono text-[10px] text-zinc-300">
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: c }} />
              {TYPE_LABELS[t]}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
