import { TYPE_COLORS, TYPE_LABELS } from '../../lib/constants'
import type { ObjectType } from '../../lib/types'

const ORDER: ObjectType[] = [
  'character',
  'location',
  'item',
  'quest',
  'mechanic',
  'audio',
  'art_reference',
  'lore',
  'level',
  'custom',
]

export function ObjectBreakdown({ counts }: { counts: Map<ObjectType, number> }) {
  const parts = ORDER.filter((t) => (counts.get(t) ?? 0) > 0)
  if (parts.length === 0) {
    return <p className="text-sm text-zinc-500">No objects yet.</p>
  }
  return (
    <div className="flex flex-wrap gap-2">
      {parts.map((t) => {
        const n = counts.get(t) ?? 0
        const c = TYPE_COLORS[t]
        return (
          <span
            key={t}
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs"
            style={{
              borderColor: `${c}44`,
              backgroundColor: `${c}15`,
              color: '#e4e4e7',
            }}
          >
            <span className="size-2 rounded-full" style={{ backgroundColor: c }} />
            <span className="tabular-nums font-semibold">{n}</span>
            {TYPE_LABELS[t]}s
          </span>
        )
      })}
    </div>
  )
}
