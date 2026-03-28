import { useState } from 'react'
import { useNavigate } from 'react-router'
import { X } from 'lucide-react'
import { TYPE_COLORS, TYPE_LABELS } from '../../lib/constants'
import type { ObjectType } from '../../lib/types'
import { TypeIcon } from '../shared/TypeIcon'
import { createObjectTemplate, useAppStore } from '../../store/useAppStore'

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

export function CreateObjectModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const navigate = useNavigate()
  const addObject = useAppStore((s) => s.addObject)
  const setSelectedObjectId = useAppStore((s) => s.setSelectedObjectId)

  const [type, setType] = useState<ObjectType>('character')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  if (!open) return null

  const submit = () => {
    const n = name.trim()
    if (!n) return
    const template = createObjectTemplate(type, n, description.trim(), TYPE_COLORS[type])
    const id = addObject(template)
    setSelectedObjectId(id)
    setName('')
    setDescription('')
    setType('character')
    onClose()
    navigate('/objects')
  }

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-object-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.08] bg-gf-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-gf-border px-6 py-4">
          <h2 id="create-object-title" className="text-lg font-semibold text-zinc-100">
            New game object
          </h2>
          <button
            type="button"
            className="rounded-lg p-2 text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div>
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Type
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {ALL_TYPES.map((t) => {
                const sel = type === t
                const c = TYPE_COLORS[t]
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className="flex flex-col items-center gap-2 rounded-xl border p-3 transition-all duration-150"
                    style={{
                      borderColor: sel ? c : 'rgba(255,255,255,0.08)',
                      backgroundColor: sel ? `${c}22` : 'rgba(255,255,255,0.02)',
                      boxShadow: sel ? `0 0 0 1px ${c}55` : undefined,
                    }}
                  >
                    <TypeIcon type={t} size={22} style={{ color: c }} />
                    <span className="text-center font-mono text-[10px] leading-tight text-zinc-300">
                      {TYPE_LABELS[t]}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Name <span className="text-red-400">*</span>
            </label>
            <input
              className="w-full rounded-lg border border-white/[0.08] bg-gf-bg px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Kira"
              autoFocus
            />
          </div>

          <div>
            <label className="mb-2 block font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Brief description
            </label>
            <textarea
              className="min-h-[100px] w-full resize-y rounded-lg border border-white/[0.08] bg-gf-bg px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional — you can expand this later with markdown."
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-gf-border px-6 py-4">
          <button
            type="button"
            className="rounded-lg border border-white/[0.1] px-4 py-2 font-mono text-sm text-zinc-400 hover:bg-white/5"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!name.trim()}
            className="rounded-lg bg-violet-600 px-4 py-2 font-mono text-sm font-medium text-white transition-opacity disabled:opacity-40 hover:bg-violet-500"
            onClick={submit}
          >
            Create &amp; open
          </button>
        </div>
      </div>
    </div>
  )
}
