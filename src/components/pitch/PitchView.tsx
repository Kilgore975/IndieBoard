import { useMemo } from 'react'
import { useAppStore } from '../../store/useAppStore'
import type { GameObject } from '../../lib/types'
import { ObjectCard } from '../objects/ObjectCard'
import { PitchSection } from './PitchSection'
import { renderDescriptionHtml } from '../../lib/markdownPreview'

function fieldVal(o: GameObject, label: string): string {
  return o.fields.find((f) => f.label === label)?.value ?? ''
}

function stripWiki(s: string): string {
  return s.replace(/\[\[([^\]]+)\]\]/g, '$1')
}

export function PitchView() {
  const project = useAppStore((s) => s.project)

  const byType = useMemo(() => {
    const m = new Map<string, GameObject[]>()
    for (const o of project.objects) {
      const arr = m.get(o.type) ?? []
      arr.push(o)
      m.set(o.type, arr)
    }
    return m
  }, [project.objects])

  const accent = (i: number) =>
    project.pillars[i % Math.max(1, project.pillars.length)]?.color ?? '#8B5CF6'

  const characters = byType.get('character') ?? []
  const locations = byType.get('location') ?? []
  const mechanics = byType.get('mechanic') ?? []
  const quests = byType.get('quest') ?? []
  const audio = byType.get('audio') ?? []
  const art = byType.get('art_reference') ?? []

  const audioArt = [...audio, ...art]

  return (
    <div className="min-h-full bg-[#0a0a0e] pb-24 pt-12">
      <div className="mx-auto max-w-[800px] px-8">
        <header className="border-b border-white/[0.06] pb-16">
          <p
            className="font-mono text-xs uppercase tracking-[0.25em]"
            style={{ color: accent(0) }}
          >
            {project.genre} · {project.targetPlatform}
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-white">
            {project.name}
          </h1>
          <div className="gf-md mt-8 text-lg leading-relaxed text-zinc-400">
            {renderDescriptionHtml(project.description)}
          </div>
        </header>

        {project.pillars.length > 0 ? (
          <PitchSection
            title="Design pillars"
            kicker="North star"
            accentColor={accent(0)}
          >
            <div className="grid gap-6 sm:grid-cols-1">
              {project.pillars.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-white/[0.06] p-6"
                  style={{
                    borderLeftWidth: 4,
                    borderLeftColor: p.color,
                    background: `linear-gradient(135deg, ${p.color}12, transparent)`,
                  }}
                >
                  <h3 className="text-xl font-semibold text-zinc-100">{p.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{p.description}</p>
                </div>
              ))}
            </div>
          </PitchSection>
        ) : null}

        {characters.length > 0 ? (
          <PitchSection title="Characters" kicker="Cast" accentColor={accent(1)}>
            <div className="grid gap-6 sm:grid-cols-2">
              {characters.map((c) => (
                <ObjectCard
                  key={c.id}
                  title={c.name}
                  subtitle={fieldVal(c, 'Role') || 'Character'}
                  description={stripWiki(c.description).slice(0, 220) + (c.description.length > 220 ? '…' : '')}
                  imageUrl={c.imageUrl || undefined}
                  accentColor={c.color}
                />
              ))}
            </div>
          </PitchSection>
        ) : null}

        {locations.length > 0 ? (
          <PitchSection title="World" kicker="Places" accentColor={accent(2)}>
            <div className="relative grid gap-4 sm:grid-cols-2">
              {locations.map((loc, idx) => (
                <div
                  key={loc.id}
                  className="relative rounded-2xl border border-white/[0.06] bg-gf-surface/60 p-5"
                  style={{
                    transform: `translate(${idx % 2 === 0 ? 0 : 8}px, ${idx * 4}px)`,
                    borderTopColor: loc.color,
                    borderTopWidth: 3,
                  }}
                >
                  <h3 className="text-lg font-semibold text-zinc-100">{loc.name}</h3>
                  <p className="mt-1 font-mono text-[10px] uppercase text-zinc-500">
                    {fieldVal(loc, 'Biome') || fieldVal(loc, 'Region')}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {stripWiki(loc.description).slice(0, 180)}
                    {loc.description.length > 180 ? '…' : ''}
                  </p>
                </div>
              ))}
            </div>
          </PitchSection>
        ) : null}

        {mechanics.length > 0 ? (
          <PitchSection title="Gameplay" kicker="Mechanics" accentColor={accent(0)}>
            <ul className="space-y-6">
              {mechanics.map((m) => (
                <li
                  key={m.id}
                  className="rounded-2xl border border-white/[0.06] bg-gf-elevated/50 p-6"
                >
                  <h3 className="text-lg font-semibold text-zinc-100">{m.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {stripWiki(m.description)}
                  </p>
                  <p className="mt-4 font-mono text-xs text-zinc-500">
                    Affected: {fieldVal(m, 'Affected Objects') || '—'}
                  </p>
                </li>
              ))}
            </ul>
          </PitchSection>
        ) : null}

        {quests.length > 0 ? (
          <PitchSection title="Quests & story" kicker="Narrative" accentColor={accent(1)}>
            <ol className="relative space-y-8 border-l border-white/[0.08] pl-8">
              {quests.map((q, i) => (
                <li key={q.id} className="relative">
                  <span
                    className="absolute -left-[39px] top-1 flex size-5 items-center justify-center rounded-full border font-mono text-[10px]"
                    style={{ borderColor: q.color, color: q.color }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-100">{q.name}</h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    {stripWiki(q.description).length > 200
                      ? `${stripWiki(q.description).slice(0, 200)}…`
                      : stripWiki(q.description)}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-zinc-500">
                    {fieldVal(q, 'Quest Type')} · Giver: {fieldVal(q, 'Giver') || '—'}
                  </p>
                </li>
              ))}
            </ol>
          </PitchSection>
        ) : null}

        {audioArt.length > 0 ? (
          <PitchSection title="Audio & art direction" kicker="Sensory" accentColor={accent(2)}>
            <div className="grid gap-6 sm:grid-cols-2">
              {audioArt.map((o) => (
                <ObjectCard
                  key={o.id}
                  title={o.name}
                  subtitle={o.type === 'audio' ? 'Audio' : 'Art reference'}
                  description={
                    stripWiki(o.description).slice(0, 200) +
                    (o.description.length > 200 ? '…' : '')
                  }
                  imageUrl={o.imageUrl || undefined}
                  accentColor={o.color}
                />
              ))}
            </div>
          </PitchSection>
        ) : null}
      </div>
    </div>
  )
}
