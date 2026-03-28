import { useMemo } from 'react'
import { useNavigate, useOutletContext } from 'react-router'
import { Plus } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import type { LayoutOutletContext } from '../layout/MainLayout'
import type { ObjectType } from '../../lib/types'
import { PillarCard } from './PillarCard'
import { ObjectBreakdown } from './ObjectBreakdown'
import { RecentActivity } from './RecentActivity'

export function Dashboard() {
  const { openCreateModal } = useOutletContext<LayoutOutletContext>()
  const navigate = useNavigate()
  const project = useAppStore((s) => s.project)
  const updateProject = useAppStore((s) => s.updateProject)
  const setSelectedObjectId = useAppStore((s) => s.setSelectedObjectId)

  const countsByType = useMemo(() => {
    const m = new Map<ObjectType, number>()
    const types: ObjectType[] = [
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
    for (const t of types) m.set(t, 0)
    for (const o of project.objects) m.set(o.type, (m.get(o.type) ?? 0) + 1)
    return m
  }, [project.objects])

  const pillarCounts = useMemo(() => {
    const m = new Map<string, number>()
    for (const p of project.pillars) m.set(p.id, 0)
    for (const o of project.objects) {
      for (const pid of o.pillarIds) {
        m.set(pid, (m.get(pid) ?? 0) + 1)
      }
    }
    return m
  }, [project.objects, project.pillars])

  const goObject = (id: string) => {
    setSelectedObjectId(id)
    navigate('/objects')
  }

  return (
    <div className="relative min-h-full p-8 pb-28">
      <header className="mx-auto max-w-5xl rounded-2xl border border-white/[0.06] bg-gf-surface p-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <input
              className="w-full border-none bg-transparent text-3xl font-semibold tracking-tight text-white outline-none placeholder:text-zinc-600"
              value={project.name}
              onChange={(e) => updateProject({ name: e.target.value })}
            />
            <div className="mt-4 flex flex-wrap gap-4">
              <label className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Genre
                <input
                  className="rounded-lg border border-white/[0.08] bg-gf-bg px-3 py-2 font-sans text-sm text-zinc-200"
                  value={project.genre}
                  onChange={(e) => updateProject({ genre: e.target.value })}
                />
              </label>
              <label className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Platform
                <input
                  className="rounded-lg border border-white/[0.08] bg-gf-bg px-3 py-2 font-sans text-sm text-zinc-200"
                  value={project.targetPlatform}
                  onChange={(e) => updateProject({ targetPlatform: e.target.value })}
                />
              </label>
            </div>
          </div>
        </div>
        <textarea
          className="mt-6 min-h-[88px] w-full resize-y rounded-xl border border-white/[0.06] bg-gf-bg/80 px-4 py-3 text-sm leading-relaxed text-zinc-300"
          value={project.description}
          onChange={(e) => updateProject({ description: e.target.value })}
          placeholder="Project pitch / high-level vision…"
        />
      </header>

      <section className="mx-auto mt-10 max-w-5xl">
        <h2 className="mb-4 text-xl font-semibold text-zinc-100">Pillar health</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {project.pillars.map((p) => (
            <PillarCard
              key={p.id}
              pillar={p}
              objectCount={pillarCounts.get(p.id) ?? 0}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-zinc-100">Recent activity</h2>
          <div className="rounded-xl border border-white/[0.06] bg-gf-surface p-4">
            <RecentActivity objects={project.objects} onSelect={goObject} />
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-semibold text-zinc-100">Object breakdown</h2>
          <div className="rounded-xl border border-white/[0.06] bg-gf-surface p-4">
            <ObjectBreakdown counts={countsByType} />
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={openCreateModal}
        className="fixed bottom-10 right-10 z-50 flex size-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-[0_8px_32px_-4px_rgba(109,40,217,0.6)] transition-transform duration-150 hover:scale-105 hover:bg-violet-500"
        aria-label="Quick create object"
      >
        <Plus className="size-7" />
      </button>
    </div>
  )
}
