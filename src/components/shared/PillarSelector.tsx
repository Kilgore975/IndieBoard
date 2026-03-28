import { useAppStore } from '../../store/useAppStore'
import type { DesignPillar } from '../../lib/types'
import { Check } from 'lucide-react'

export function PillarSelector({
  selectedIds,
  onToggle,
}: {
  selectedIds: string[]
  onToggle: (pillarId: string) => void
}) {
  const pillars = useAppStore((s) => s.project.pillars)

  return (
    <div className="flex flex-wrap gap-2">
      {pillars.map((p: DesignPillar) => {
        const on = selectedIds.includes(p.id)
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => onToggle(p.id)}
            className="inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-mono text-xs transition-all duration-150 hover:border-white/20"
            style={{
              borderColor: on ? p.color : 'rgba(255,255,255,0.08)',
              backgroundColor: on ? `${p.color}22` : 'rgba(255,255,255,0.03)',
              color: on ? '#fafafa' : '#a1a1aa',
            }}
          >
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: p.color }}
            />
            {p.name}
            {on ? <Check className="size-3.5 opacity-90" /> : null}
          </button>
        )
      })}
    </div>
  )
}
