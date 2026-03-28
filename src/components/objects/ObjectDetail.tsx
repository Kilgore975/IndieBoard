import { useCallback, useMemo, useRef, useState } from 'react'
import { ImageIcon } from 'lucide-react'
import type { GameObject } from '../../lib/types'
import { renderDescriptionHtml } from '../../lib/markdownPreview'
import { TypeBadge } from '../shared/TypeBadge'
import { TagInput } from '../shared/TagInput'
import { PillarSelector } from '../shared/PillarSelector'
import { FieldEditor } from './FieldEditor'
import { LinkedObjectsList } from './LinkedObjectsList'
import { ObjectSearch } from './ObjectSearch'
import { ConfirmDialog } from '../shared/ConfirmDialog'
import { useAppStore } from '../../store/useAppStore'

function WikiDescriptionEditor({
  value,
  onChange,
  allObjects,
  currentId,
  onWikiNavigate,
}: {
  value: string
  onChange: (v: string) => void
  allObjects: GameObject[]
  currentId: string
  onWikiNavigate: (name: string) => void
}) {
  const ta = useRef<HTMLTextAreaElement>(null)
  const [wikiOpen, setWikiOpen] = useState(false)
  const [wikiQuery, setWikiQuery] = useState('')
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 })

  const candidates = useMemo(() => {
    const pool = allObjects.filter((o) => o.id !== currentId)
    const q = wikiQuery.trim().toLowerCase()
    if (!q) return pool.slice(0, 12)
    return pool.filter((o) => o.name.toLowerCase().includes(q)).slice(0, 20)
  }, [allObjects, currentId, wikiQuery])

  const syncWikiState = useCallback(() => {
    const el = ta.current
    if (!el) return
    const v = el.value
    const pos = el.selectionStart ?? v.length
    const before = v.slice(0, pos)
    const last = before.lastIndexOf('[[')
    if (last === -1) {
      setWikiOpen(false)
      return
    }
    const inner = before.slice(last + 2)
    if (inner.includes(']]')) {
      setWikiOpen(false)
      return
    }
    setWikiQuery(inner)
    setWikiOpen(true)
    const rect = el.getBoundingClientRect()
    setMenuPos({ top: rect.bottom + 4, left: rect.left })
  }, [])

  const handleChange = (v: string) => {
    onChange(v)
    requestAnimationFrame(syncWikiState)
  }

  const insertWikiName = (name: string) => {
    const el = ta.current
    if (!el) return
    const v = value
    const pos = el.selectionStart ?? v.length
    const before = v.slice(0, pos)
    const last = before.lastIndexOf('[[')
    if (last === -1) return
    const head = v.slice(0, last + 2)
    const tail = v.slice(pos)
    const next = `${head}${name}]]${tail}`
    onChange(next)
    setWikiOpen(false)
    const cp = head.length + name.length + 2
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(cp, cp)
    })
  }

  return (
    <div className="relative">
      <textarea
        ref={ta}
        className="min-h-[200px] w-full resize-y rounded-xl border border-white/[0.08] bg-gf-bg px-4 py-3 font-mono text-sm leading-relaxed text-zinc-200 placeholder:text-zinc-600"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        onKeyUp={syncWikiState}
        onClick={syncWikiState}
        placeholder="Markdown supported. Link objects with [[Object Name]] — type [[ for suggestions."
        spellCheck={false}
      />
      {wikiOpen && candidates.length > 0 ? (
        <ul
          className="fixed z-[120] max-h-48 min-w-[220px] overflow-y-auto rounded-lg border border-white/[0.12] bg-gf-elevated py-1 shadow-xl"
          style={{ top: menuPos.top, left: menuPos.left }}
        >
          {candidates.map((o) => (
            <li key={o.id}>
              <button
                type="button"
                className="block w-full px-3 py-2 text-left text-sm text-zinc-200 hover:bg-white/10"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insertWikiName(o.name)}
              >
                {o.name}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-3 rounded-xl border border-white/[0.06] bg-gf-bg/50 p-4">
        <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
          Preview
        </p>
        <div className="gf-md prose prose-invert max-w-none text-sm">
          {value.trim() ? (
            renderDescriptionHtml(value, onWikiNavigate)
          ) : (
            <p className="text-zinc-600">Nothing to preview yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export function ObjectDetail({ object }: { object: GameObject }) {
  const project = useAppStore((s) => s.project)
  const updateObject = useAppStore((s) => s.updateObject)
  const deleteObject = useAppStore((s) => s.deleteObject)
  const linkObjects = useAppStore((s) => s.linkObjects)
  const unlinkObjects = useAppStore((s) => s.unlinkObjects)
  const setSelectedObjectId = useAppStore((s) => s.setSelectedObjectId)

  const [nameDraft, setNameDraft] = useState(object.name)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [linkPanel, setLinkPanel] = useState(false)

  const linkedObjs = useMemo(
    () =>
      object.linkedObjectIds
        .map((id) => project.objects.find((o) => o.id === id))
        .filter(Boolean) as GameObject[],
    [object.linkedObjectIds, project.objects],
  )

  const exclude = useMemo(() => new Set([object.id, ...object.linkedObjectIds]), [object])

  const resolveWiki = useCallback(
    (name: string) => {
      const exact = project.objects.find((o) => o.name.toLowerCase() === name.toLowerCase())
      if (exact) {
        setSelectedObjectId(exact.id)
        return
      }
      const partial = project.objects.find((o) => o.name.toLowerCase().includes(name.toLowerCase()))
      if (partial) setSelectedObjectId(partial.id)
    },
    [project.objects, setSelectedObjectId],
  )

  const onPillarToggle = (pillarId: string) => {
    const has = object.pillarIds.includes(pillarId)
    updateObject(object.id, {
      pillarIds: has ? object.pillarIds.filter((p) => p !== pillarId) : [...object.pillarIds, pillarId],
    })
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto">
      <div className="border-b border-gf-border p-6">
        <div className="flex flex-wrap items-start gap-4">
          <input
            className="min-w-0 flex-1 border-none bg-transparent text-2xl font-semibold tracking-tight text-white outline-none placeholder:text-zinc-600"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            onBlur={() => {
              const t = nameDraft.trim()
              if (t && t !== object.name) updateObject(object.id, { name: t })
              else setNameDraft(object.name)
            }}
          />
          <div className="flex items-center gap-3">
            <label className="flex cursor-pointer items-center gap-2 font-mono text-[10px] uppercase text-zinc-500">
              Accent
              <input
                type="color"
                value={object.color}
                onChange={(e) => updateObject(object.id, { color: e.target.value })}
                className="size-8 cursor-pointer overflow-hidden rounded-lg border border-white/10 bg-transparent p-0"
              />
            </label>
            <TypeBadge type={object.type} />
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
            Design pillars
          </p>
          <PillarSelector selectedIds={object.pillarIds} onToggle={onPillarToggle} />
        </div>

        <div className="mt-4">
          <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-500">
            Tags
          </p>
          <TagInput
            tags={object.tags}
            onChange={(tags) => updateObject(object.id, { tags })}
          />
        </div>
      </div>

      <section className="border-b border-gf-border p-6">
        <h3 className="mb-3 text-base font-semibold text-zinc-200">Description</h3>
        <WikiDescriptionEditor
          value={object.description}
          onChange={(description) => updateObject(object.id, { description })}
          allObjects={project.objects}
          currentId={object.id}
          onWikiNavigate={resolveWiki}
        />
      </section>

      <section className="border-b border-gf-border p-6">
        <h3 className="mb-3 text-base font-semibold text-zinc-200">Custom fields</h3>
        <FieldEditor
          fields={object.fields}
          onChange={(fields) => updateObject(object.id, { fields })}
        />
      </section>

      <section className="border-b border-gf-border p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-zinc-200">
            Linked objects
            <span className="ml-2 rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-xs text-zinc-400">
              {linkedObjs.length}
            </span>
          </h3>
          <button
            type="button"
            onClick={() => setLinkPanel((v) => !v)}
            className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 font-mono text-xs text-violet-200 hover:bg-violet-500/20"
          >
            {linkPanel ? 'Close' : 'Link object'}
          </button>
        </div>
        {linkPanel ? (
          <div className="mb-4 rounded-xl border border-white/[0.06] bg-gf-bg/80 p-4">
            <ObjectSearch
              objects={project.objects}
              excludeIds={exclude}
              onSelect={(id) => {
                linkObjects(object.id, id)
                setLinkPanel(false)
              }}
            />
          </div>
        ) : null}
        <LinkedObjectsList
          linked={linkedObjs}
          onNavigate={(id) => setSelectedObjectId(id)}
          onUnlink={(id) => unlinkObjects(object.id, id)}
        />
      </section>

      <section className="border-b border-gf-border p-6">
        <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-zinc-200">
          <ImageIcon className="size-4 opacity-70" />
          Image
        </h3>
        {object.imageUrl ? (
          <img
            src={object.imageUrl}
            alt=""
            className="mb-3 max-h-48 w-full rounded-lg border border-white/[0.08] object-cover"
          />
        ) : null}
        <input
          className="w-full rounded-lg border border-white/[0.08] bg-gf-bg px-3 py-2 font-mono text-sm text-zinc-200"
          value={object.imageUrl}
          onChange={(e) => updateObject(object.id, { imageUrl: e.target.value })}
          placeholder="Paste external image URL"
        />
      </section>

      <section className="p-6">
        <h3 className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-red-400/90">
          Danger zone
        </h3>
        <button
          type="button"
          className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 font-mono text-sm text-red-200 hover:bg-red-500/20"
          onClick={() => setDeleteOpen(true)}
        >
          Delete object
        </button>
      </section>

      <ConfirmDialog
        open={deleteOpen}
        title="Delete this object?"
        message="This removes the object and strips its links from everything else. This cannot be undone."
        confirmLabel="Delete"
        danger
        onConfirm={() => deleteObject(object.id)}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  )
}
