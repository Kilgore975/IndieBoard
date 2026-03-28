import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Map as MapIcon,
  Plus,
  Presentation,
  Shapes,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { TYPE_COLORS, TYPE_LABELS } from '../../lib/constants'
import type { ObjectType } from '../../lib/types'
import { TypeIcon } from '../shared/TypeIcon'
import { useAppStore } from '../../store/useAppStore'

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

export function Sidebar({ onQuickCreate }: { onQuickCreate: () => void }) {
  const navigate = useNavigate()
  const project = useAppStore((s) => s.project)
  const setFilters = useAppStore((s) => s.setFilters)
  const clearFilters = useAppStore((s) => s.clearFilters)
  const [typesOpen, setTypesOpen] = useState(true)

  const counts = useMemo(() => {
    const m = new Map<ObjectType, number>()
    for (const t of ALL_TYPES) m.set(t, 0)
    for (const o of project.objects) {
      m.set(o.type, (m.get(o.type) ?? 0) + 1)
    }
    return m
  }, [project.objects])

  const navCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 font-mono text-sm transition-all duration-150 ${
      isActive
        ? 'bg-white/[0.08] text-white shadow-[0_0_0_1px_rgba(139,92,246,0.35)]'
        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
    }`

  const goObjectsWithType = (type: ObjectType) => {
    clearFilters()
    setFilters({ types: [type], pillarId: null, tags: [], search: '' })
    navigate('/objects')
  }

  const goObjectsWithPillar = (pillarId: string) => {
    clearFilters()
    setFilters({ pillarId, types: [], tags: [], search: '' })
    navigate('/objects')
  }

  return (
    <aside className="sticky top-0 flex h-screen w-[252px] shrink-0 flex-col border-r border-gf-border bg-gf-surface">
      <div className="border-b border-gf-border px-4 py-5">
        <h1 className="font-mono text-lg font-semibold tracking-tight text-white">GameForge</h1>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Living design doc
        </p>
      </div>

      <nav className="flex flex-col gap-0.5 p-3">
        <NavLink to="/" end className={navCls}>
          <LayoutDashboard className="size-4 shrink-0 opacity-80" />
          Dashboard
        </NavLink>
        <NavLink to="/objects" className={navCls}>
          <Shapes className="size-4 shrink-0 opacity-80" />
          Objects
        </NavLink>
        <NavLink to="/map" className={navCls}>
          <MapIcon className="size-4 shrink-0 opacity-80" />
          Map
        </NavLink>
        <NavLink to="/pitch" className={navCls}>
          <Presentation className="size-4 shrink-0 opacity-80" />
          Pitch
        </NavLink>
      </nav>

      <div className="mx-3 border-t border-gf-border pt-3">
        <button
          type="button"
          onClick={() => setTypesOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-lg px-2 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 hover:text-zinc-300"
        >
          Object types
          {typesOpen ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
        </button>
        {typesOpen ? (
          <ul className="mt-1 space-y-0.5 pb-2">
            {ALL_TYPES.map((type) => (
              <li key={type}>
                <button
                  type="button"
                  onClick={() => goObjectsWithType(type)}
                  className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left font-mono text-xs text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-zinc-200"
                >
                  <span className="flex items-center gap-2">
                    <TypeIcon type={type} size={14} style={{ color: TYPE_COLORS[type] }} />
                    {TYPE_LABELS[type]}
                  </span>
                  <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[10px] text-zinc-500">
                    {counts.get(type) ?? 0}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mx-3 flex-1 overflow-y-auto border-t border-gf-border pt-3">
        <p className="px-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
          Design pillars
        </p>
        <ul className="mt-2 space-y-1 pb-4">
          {project.pillars.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => goObjectsWithPillar(p.id)}
                className="flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-white/[0.04]"
              >
                <span
                  className="mt-1 size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <span className="text-xs leading-snug text-zinc-400 hover:text-zinc-200">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-gf-border p-3">
        <button
          type="button"
          onClick={onQuickCreate}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/15 py-3 font-mono text-sm font-medium text-violet-200 transition-all duration-150 hover:bg-violet-500/25"
        >
          <Plus className="size-4" />
          New object
        </button>
      </div>
    </aside>
  )
}
