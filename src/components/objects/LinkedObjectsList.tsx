import { Link2Off } from 'lucide-react'
import type { GameObject } from '../../lib/types'
import { TYPE_COLORS } from '../../lib/constants'
import { TypeIcon } from '../shared/TypeIcon'

export function LinkedObjectsList({
  linked,
  onNavigate,
  onUnlink,
}: {
  linked: GameObject[]
  onNavigate: (id: string) => void
  onUnlink: (id: string) => void
}) {
  if (linked.length === 0) {
    return (
      <p className="text-sm text-zinc-500">No linked objects yet. Link related design elements.</p>
    )
  }

  return (
    <ul className="space-y-2">
      {linked.map((o) => (
        <li
          key={o.id}
          className="group flex items-start gap-3 rounded-lg border border-white/[0.06] bg-gf-bg/60 p-3"
        >
          <button
            type="button"
            className="mt-0.5 shrink-0"
            onClick={() => onNavigate(o.id)}
            aria-label={`Open ${o.name}`}
          >
            <TypeIcon type={o.type} size={20} style={{ color: TYPE_COLORS[o.type] }} />
          </button>
          <button
            type="button"
            className="min-w-0 flex-1 text-left"
            onClick={() => onNavigate(o.id)}
          >
            <span className="font-medium text-zinc-200 hover:text-violet-300">{o.name}</span>
            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-zinc-500">
              {o.description.replace(/\[\[([^\]]+)\]\]/g, '$1')}
            </p>
          </button>
          <button
            type="button"
            className="shrink-0 rounded-md p-1.5 text-zinc-600 opacity-0 transition-all hover:bg-red-500/15 hover:text-red-400 group-hover:opacity-100"
            onClick={() => onUnlink(o.id)}
            aria-label={`Unlink ${o.name}`}
          >
            <Link2Off className="size-4" />
          </button>
        </li>
      ))}
    </ul>
  )
}
