import { useMemo } from 'react'
import type { GameObject } from '../../lib/types'
import { formatRelativeTime } from '../../lib/utils'
import { TypeIcon } from '../shared/TypeIcon'
import { TYPE_COLORS } from '../../lib/constants'

export function RecentActivity({
  objects,
  onSelect,
}: {
  objects: GameObject[]
  onSelect: (id: string) => void
}) {
  const recent = useMemo(() => {
    return [...objects]
      .sort((a, b) => {
        const ta = Math.max(new Date(a.updatedAt).getTime(), new Date(a.createdAt).getTime())
        const tb = Math.max(new Date(b.updatedAt).getTime(), new Date(b.createdAt).getTime())
        return tb - ta
      })
      .slice(0, 10)
  }, [objects])

  if (recent.length === 0) {
    return <p className="text-sm text-zinc-500">No activity yet.</p>
  }

  return (
    <ul className="space-y-1">
      {recent.map((o) => {
        const ts =
          new Date(o.updatedAt).getTime() >= new Date(o.createdAt).getTime()
            ? o.updatedAt
            : o.createdAt
        return (
          <li key={o.id}>
            <button
              type="button"
              onClick={() => onSelect(o.id)}
              className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-white/[0.04]"
            >
              <TypeIcon type={o.type} size={18} style={{ color: TYPE_COLORS[o.type] }} />
              <span className="min-w-0 flex-1 truncate font-medium text-zinc-200">{o.name}</span>
              <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                {formatRelativeTime(ts)}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
