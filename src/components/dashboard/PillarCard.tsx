import type { DesignPillar } from '../../lib/types'
import { AlertTriangle } from 'lucide-react'

export function PillarCard({
  pillar,
  objectCount,
}: {
  pillar: DesignPillar
  objectCount: number
}) {
  const empty = objectCount === 0
  return (
    <article
      className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-gf-elevated p-5 transition-shadow duration-150 hover:shadow-[0_0_24px_-8px_rgba(0,0,0,0.5)]"
      style={{ boxShadow: empty ? `inset 0 0 0 1px ${pillar.color}22` : undefined }}
    >
      <div
        className="absolute left-0 top-0 h-full w-1"
        style={{ backgroundColor: pillar.color }}
      />
      <div className="pl-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-zinc-100">{pillar.name}</h3>
          {empty ? (
            <span title="No objects tagged" className="text-amber-400/90">
              <AlertTriangle className="size-4 shrink-0" />
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500">{pillar.description}</p>
        <p className="mt-4 font-mono text-xs text-zinc-400">
          <span className="text-lg font-semibold tabular-nums text-zinc-200">{objectCount}</span>{' '}
          object{objectCount === 1 ? '' : 's'}
        </p>
      </div>
    </article>
  )
}
