import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import type { GameObject } from '../../lib/types'
import { TypeIcon } from '../shared/TypeIcon'
import { TYPE_COLORS } from '../../lib/constants'

export function ObjectSearch({
  objects,
  excludeIds,
  onSelect,
  placeholder = 'Search objects…',
}: {
  objects: GameObject[]
  excludeIds: Set<string>
  onSelect: (id: string) => void
  placeholder?: string
}) {
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    let list = objects.filter((o) => !excludeIds.has(o.id))
    if (t) {
      list = list.filter(
        (o) =>
          o.name.toLowerCase().includes(t) ||
          o.description.toLowerCase().includes(t) ||
          o.tags.some((tag) => tag.toLowerCase().includes(t)),
      )
    }
    return list.slice(0, 50)
  }, [objects, excludeIds, q])

  return (
    <div className="relative">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
        <input
          className="w-full rounded-lg border border-white/[0.08] bg-gf-bg py-2.5 pl-10 pr-3 font-mono text-sm text-zinc-200 placeholder:text-zinc-600"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      <ul className="mt-2 max-h-56 overflow-y-auto rounded-lg border border-white/[0.08] bg-gf-elevated">
        {filtered.length === 0 ? (
          <li className="px-3 py-4 text-center text-sm text-zinc-500">No matches</li>
        ) : (
          filtered.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                className="flex w-full items-start gap-3 border-b border-white/[0.04] px-3 py-2.5 text-left transition-colors last:border-0 hover:bg-white/[0.04]"
                onClick={() => {
                  onSelect(o.id)
                  setQ('')
                }}
              >
                <TypeIcon type={o.type} size={18} style={{ color: TYPE_COLORS[o.type] }} />
                <span>
                  <span className="block font-medium text-zinc-200">{o.name}</span>
                  <span className="line-clamp-1 text-xs text-zinc-500">{o.description}</span>
                </span>
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
