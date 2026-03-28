import { useMemo, useState } from 'react'
import { useOutletContext } from 'react-router'
import type { LayoutOutletContext } from '../layout/MainLayout'
import { ArrowDownUp, Box, Link2 } from 'lucide-react'
import { EmptyState } from '../shared/EmptyState'
import type { ObjectType } from '../../lib/types'
import { TYPE_COLORS, TYPE_LABELS } from '../../lib/constants'
import { TypeIcon } from '../shared/TypeIcon'
import { useAppStore } from '../../store/useAppStore'
import { filterObjects } from '../../lib/utils'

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

type SortKey = 'name' | 'type' | 'updatedAt'

export function ObjectList({
  selectedId,
  onSelect,
}: {
  selectedId: string | null
  onSelect: (id: string) => void
}) {
  const { openCreateModal } = useOutletContext<LayoutOutletContext>()
  const project = useAppStore((s) => s.project)
  const filters = useAppStore((s) => s.filters)
  const setFilters = useAppStore((s) => s.setFilters)

  const [sortKey, setSortKey] = useState<SortKey>('updatedAt')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const allTags = useMemo(() => {
    const s = new Set<string>()
    for (const o of project.objects) for (const t of o.tags) s.add(t)
    return [...s].sort()
  }, [project.objects])

  const filtered = useMemo(
    () => filterObjects(project.objects, filters),
    [project.objects, filters],
  )

  const sorted = useMemo(() => {
    const arr = [...filtered]
    arr.sort((a, b) => {
      let cmp = 0
      if (sortKey === 'name') cmp = a.name.localeCompare(b.name)
      else if (sortKey === 'type') cmp = a.type.localeCompare(b.type)
      else cmp = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
      return sortDir === 'asc' ? cmp : -cmp
    })
    return arr
  }, [filtered, sortKey, sortDir])

  const toggleType = (t: ObjectType) => {
    const has = filters.types.includes(t)
    setFilters({
      types: has ? filters.types.filter((x) => x !== t) : [...filters.types, t],
    })
  }

  const toggleTag = (tag: string) => {
    const has = filters.tags.includes(tag)
    setFilters({
      tags: has ? filters.tags.filter((x) => x !== tag) : [...filters.tags, tag],
    })
  }

  const cycleSort = (key: SortKey) => {
    if (sortKey !== key) {
      setSortKey(key)
      setSortDir(key === 'name' || key === 'type' ? 'asc' : 'desc')
    } else {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col border-r border-gf-border bg-gf-surface">
      <div className="shrink-0 border-b border-gf-border p-4">
        <input
          className="w-full rounded-lg border border-white/[0.08] bg-gf-bg px-3 py-2.5 font-mono text-sm text-zinc-200 placeholder:text-zinc-600"
          placeholder="Search name, description, tags, fields…"
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
      </div>

      <div className="shrink-0 space-y-3 border-b border-gf-border px-4 py-3">
        <div>
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">Type</p>
          <div className="flex flex-wrap gap-1.5">
            {ALL_TYPES.map((t) => {
              const on = filters.types.includes(t)
              const c = TYPE_COLORS[t]
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleType(t)}
                  className="rounded-full border px-2 py-0.5 font-mono text-[10px] transition-all duration-150"
                  style={{
                    borderColor: on ? c : 'rgba(255,255,255,0.1)',
                    backgroundColor: on ? `${c}28` : 'transparent',
                    color: on ? '#fafafa' : '#71717a',
                  }}
                >
                  {TYPE_LABELS[t]}
                </button>
              )
            })}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Tag
            </label>
            <select
              className="w-full rounded-lg border border-white/[0.08] bg-gf-bg px-2 py-2 font-mono text-xs text-zinc-300"
              value=""
              onChange={(e) => {
                const v = e.target.value
                if (v) toggleTag(v)
                e.target.value = ''
              }}
            >
              <option value="">Add tag filter…</option>
              {allTags.map((t) => (
                <option key={t} value={t}>
                  {t}
                  {filters.tags.includes(t) ? ' ✓' : ''}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Pillar
            </label>
            <select
              className="w-full rounded-lg border border-white/[0.08] bg-gf-bg px-2 py-2 font-mono text-xs text-zinc-300"
              value={filters.pillarId ?? ''}
              onChange={(e) =>
                setFilters({ pillarId: e.target.value || null })
              }
            >
              <option value="">Any pillar</option>
              {project.pillars.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {filters.tags.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {filters.tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => toggleTag(t)}
                className="rounded-full bg-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:bg-red-500/20"
              >
                {t} ×
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2 border-b border-gf-border px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
        <ArrowDownUp className="size-3.5" />
        <button
          type="button"
          className={sortKey === 'name' ? 'text-violet-300' : ''}
          onClick={() => cycleSort('name')}
        >
          Name{sortKey === 'name' ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
        </button>
        <span className="text-zinc-700">|</span>
        <button
          type="button"
          className={sortKey === 'type' ? 'text-violet-300' : ''}
          onClick={() => cycleSort('type')}
        >
          Type{sortKey === 'type' ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
        </button>
        <span className="text-zinc-700">|</span>
        <button
          type="button"
          className={sortKey === 'updatedAt' ? 'text-violet-300' : ''}
          onClick={() => cycleSort('updatedAt')}
        >
          Updated{sortKey === 'updatedAt' ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {sorted.length === 0 ? (
          <EmptyState
            icon={<Box className="mx-auto size-12 opacity-35" />}
            title={project.objects.length === 0 ? 'Your game world is empty' : 'No matching objects'}
            description={
              project.objects.length === 0
                ? 'Create your first object to start shaping characters, places, mechanics, and story.'
                : 'Try clearing filters or adjusting search.'
            }
            action={
              project.objects.length === 0 ? (
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 font-mono text-sm font-medium text-white hover:bg-violet-500"
                >
                  Create object
                </button>
              ) : undefined
            }
          />
        ) : (
          <ul>
            {sorted.map((o) => {
          const sel = o.id === selectedId
          return (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => onSelect(o.id)}
                className={`flex w-full flex-col gap-1 border-b border-white/[0.04] px-4 py-3 text-left transition-colors duration-150 ${
                  sel ? 'bg-violet-500/15' : 'hover:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <TypeIcon type={o.type} size={18} style={{ color: o.color || TYPE_COLORS[o.type] }} />
                  <span className="truncate font-medium text-zinc-100">{o.name}</span>
                  <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                    <Link2 className="size-3" />
                    {o.linkedObjectIds.length}
                  </span>
                </div>
                <p className="line-clamp-2 pl-[26px] text-xs leading-relaxed text-zinc-500">
                  {o.description || 'No description'}
                </p>
                {o.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-1 pl-[26px]">
                    {o.tags.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </button>
            </li>
          )
        })}
          </ul>
        )}
      </div>
    </div>
  )
}
