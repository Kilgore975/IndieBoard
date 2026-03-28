import { Focus, GitBranch, Circle as CircleIcon } from 'lucide-react'
import { TYPE_LABELS } from '../../lib/constants'
import type { DesignPillar, ObjectType } from '../../lib/types'

const ALL_TYPES: ObjectType[] = [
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

export function MapToolbar({
  disabledTypes,
  onToggleType,
  pillarId,
  pillars,
  onPillarChange,
  layoutMode,
  onLayoutToggle,
  onFit,
}: {
  disabledTypes: Set<ObjectType>
  onToggleType: (t: ObjectType) => void
  pillarId: string | null
  pillars: DesignPillar[]
  onPillarChange: (id: string | null) => void
  layoutMode: 'cose' | 'circle'
  onLayoutToggle: () => void
  onFit: () => void
}) {
  return (
    <div className="absolute left-4 top-4 z-10 flex max-w-[min(100%-2rem,420px)] flex-col gap-3 rounded-xl border border-white/[0.08] bg-gf-surface/95 p-4 shadow-xl backdrop-blur-sm">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onFit}
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-gf-bg px-3 py-2 font-mono text-xs text-zinc-200 hover:bg-white/5"
        >
          <Focus className="size-3.5" />
          Fit
        </button>
        <button
          type="button"
          onClick={onLayoutToggle}
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-gf-bg px-3 py-2 font-mono text-xs text-zinc-200 hover:bg-white/5"
        >
          {layoutMode === 'cose' ? (
            <CircleIcon className="size-3.5" />
          ) : (
            <GitBranch className="size-3.5" />
          )}
          {layoutMode === 'cose' ? 'Circle layout' : 'Cose layout'}
        </button>
      </div>
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          Types visible
        </p>
        <div className="flex flex-wrap gap-1.5">
          {ALL_TYPES.map((t) => {
            const on = !disabledTypes.has(t)
            return (
              <button
                key={t}
                type="button"
                onClick={() => onToggleType(t)}
                className="rounded-md border px-2 py-1 font-mono text-[10px] transition-colors"
                style={{
                  borderColor: on ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)',
                  opacity: on ? 1 : 0.45,
                  backgroundColor: on ? 'rgba(255,255,255,0.06)' : 'transparent',
                }}
              >
                {TYPE_LABELS[t]}
              </button>
            )
          })}
        </div>
      </div>
      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          Pillar filter
        </label>
        <select
          className="w-full rounded-lg border border-white/[0.1] bg-gf-bg px-2 py-2 font-mono text-xs text-zinc-200"
          value={pillarId ?? ''}
          onChange={(e) => onPillarChange(e.target.value || null)}
        >
          <option value="">All objects</option>
          {pillars.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
