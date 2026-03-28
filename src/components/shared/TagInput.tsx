import { X } from 'lucide-react'
import { useCallback, useState } from 'react'

export function TagInput({
  tags,
  onChange,
  placeholder = 'Add tag…',
}: {
  tags: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
}) {
  const [input, setInput] = useState('')

  const commit = useCallback(() => {
    const t = input.trim()
    if (!t) return
    if (!tags.some((x) => x.toLowerCase() === t.toLowerCase())) {
      onChange([...tags, t])
    }
    setInput('')
  }, [input, tags, onChange])

  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((t) => (
        <span
          key={t}
          className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-gf-elevated px-2.5 py-0.5 font-mono text-xs text-zinc-300"
        >
          {t}
          <button
            type="button"
            className="rounded p-0.5 text-zinc-500 transition-colors hover:bg-white/10 hover:text-zinc-200"
            onClick={() => onChange(tags.filter((x) => x !== t))}
            aria-label={`Remove tag ${t}`}
          >
            <X className="size-3.5" />
          </button>
        </span>
      ))}
      <input
        className="min-w-[120px] flex-1 rounded-md border border-white/[0.08] bg-gf-bg px-2 py-1 font-mono text-sm text-zinc-200 placeholder:text-zinc-600"
        value={input}
        placeholder={placeholder}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault()
            commit()
          }
        }}
        onBlur={commit}
      />
    </div>
  )
}
