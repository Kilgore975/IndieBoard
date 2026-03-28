import { Trash2 } from 'lucide-react'
import type { CustomField } from '../../lib/types'
import { generateId } from '../../lib/utils'

export function FieldEditor({
  fields,
  onChange,
}: {
  fields: CustomField[]
  onChange: (fields: CustomField[]) => void
}) {
  const update = (id: string, patch: Partial<CustomField>) => {
    onChange(fields.map((f) => (f.id === id ? { ...f, ...patch } : f)))
  }

  const remove = (id: string) => {
    onChange(fields.filter((f) => f.id !== id))
  }

  const add = () => {
    onChange([
      ...fields,
      {
        id: generateId(),
        label: 'New field',
        value: '',
        fieldType: 'text',
      },
    ])
  }

  return (
    <div className="space-y-3">
      {fields.map((f) => (
        <div
          key={f.id}
          className="group relative grid gap-2 rounded-lg border border-white/[0.06] bg-gf-bg/80 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto]"
        >
          <input
            className="rounded-md border border-white/[0.06] bg-gf-surface px-2 py-1.5 font-mono text-xs text-zinc-200"
            value={f.label}
            onChange={(e) => update(f.id, { label: e.target.value })}
            placeholder="Label"
          />
          {f.fieldType === 'boolean' ? (
            <select
              className="rounded-md border border-white/[0.06] bg-gf-surface px-2 py-1.5 font-mono text-xs text-zinc-200"
              value={f.value}
              onChange={(e) => update(f.id, { value: e.target.value })}
            >
              <option value="true">true</option>
              <option value="false">false</option>
            </select>
          ) : f.fieldType === 'number' ? (
            <input
              type="number"
              className="rounded-md border border-white/[0.06] bg-gf-surface px-2 py-1.5 font-mono text-xs text-zinc-200"
              value={f.value}
              onChange={(e) => update(f.id, { value: e.target.value })}
            />
          ) : (
            <input
              className="rounded-md border border-white/[0.06] bg-gf-surface px-2 py-1.5 text-sm text-zinc-200"
              value={f.value}
              onChange={(e) => update(f.id, { value: e.target.value })}
            />
          )}
          <div className="flex items-center gap-2 sm:justify-end">
            <select
              className="rounded-md border border-white/[0.06] bg-gf-surface px-2 py-1 font-mono text-[10px] uppercase text-zinc-400"
              value={f.fieldType}
              onChange={(e) =>
                update(f.id, { fieldType: e.target.value as CustomField['fieldType'] })
              }
            >
              <option value="text">text</option>
              <option value="number">number</option>
              <option value="boolean">boolean</option>
              <option value="select">select</option>
            </select>
            <button
              type="button"
              className="rounded-md p-1.5 text-zinc-600 opacity-0 transition-all hover:bg-red-500/15 hover:text-red-400 group-hover:opacity-100"
              onClick={() => remove(f.id)}
              aria-label="Remove field"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="w-full rounded-lg border border-dashed border-white/[0.12] py-2 font-mono text-xs text-zinc-500 transition-colors hover:border-violet-500/40 hover:text-violet-300"
      >
        + Add field
      </button>
    </div>
  )
}
