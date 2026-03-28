import { Fragment, type ReactNode } from 'react'

/** Minimal markdown + [[wiki]] rendering for description preview */
export function renderDescriptionHtml(
  text: string,
  onWikiClick?: (name: string) => void,
): ReactNode[] {
  const lines = text.split('\n')
  const out: ReactNode[] = []
  let i = 0

  const renderInline = (chunk: string, keyPrefix: string): ReactNode[] => {
    const nodes: ReactNode[] = []
    let rest = chunk
    let k = 0
    while (rest.length > 0) {
      const wiki = rest.match(/^(.*?)\[\[([^\]]+)\]\]/)
      if (wiki) {
        const [, before, name] = wiki
        if (before) nodes.push(...renderBoldItalic(before, `${keyPrefix}-${k++}`))
        const n = name.trim()
        nodes.push(
          <button
            key={`${keyPrefix}-w-${k++}`}
            type="button"
            className="gf-wiki"
            onClick={(e) => {
              e.preventDefault()
              onWikiClick?.(n)
            }}
          >
            {n}
          </button>,
        )
        rest = rest.slice(wiki[0].length)
        continue
      }
      nodes.push(...renderBoldItalic(rest, `${keyPrefix}-${k++}`))
      break
    }
    return nodes
  }

  const renderBoldItalic = (s: string, kp: string): ReactNode[] => {
    const parts: ReactNode[] = []
    let idx = 0
    const re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g
    let last = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(s)) !== null) {
      if (m.index > last) {
        parts.push(<Fragment key={`${kp}-t-${idx++}`}>{s.slice(last, m.index)}</Fragment>)
      }
      const seg = m[0]
      if (seg.startsWith('**')) {
        parts.push(
          <strong key={`${kp}-b-${idx++}`}>{seg.slice(2, -2)}</strong>,
        )
      } else {
        parts.push(<em key={`${kp}-i-${idx++}`}>{seg.slice(1, -1)}</em>)
      }
      last = m.index + seg.length
    }
    if (last < s.length) {
      parts.push(<Fragment key={`${kp}-t-${idx++}`}>{s.slice(last)}</Fragment>)
    }
    return parts.length ? parts : [<Fragment key={kp}>{s}</Fragment>]
  }

  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('### ')) {
      out.push(
        <h3 key={`l-${i}`} className="text-base font-semibold">
          {renderInline(trimmed.slice(4), `l-${i}`)}
        </h3>,
      )
    } else if (trimmed.startsWith('## ')) {
      out.push(
        <h2 key={`l-${i}`} className="text-lg font-semibold">
          {renderInline(trimmed.slice(3), `l-${i}`)}
        </h2>,
      )
    } else if (trimmed.startsWith('# ')) {
      out.push(
        <h1 key={`l-${i}`} className="text-xl font-semibold">
          {renderInline(trimmed.slice(2), `l-${i}`)}
        </h1>,
      )
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      out.push(
        <li key={`l-${i}`} className="ml-4 list-disc">
          {renderInline(trimmed.slice(2), `l-${i}`)}
        </li>,
      )
    } else if (trimmed === '') {
      out.push(<br key={`l-${i}`} />)
    } else {
      out.push(
        <p key={`l-${i}`} className="text-sm leading-relaxed text-zinc-300">
          {renderInline(line, `l-${i}`)}
        </p>,
      )
    }
    i++
  }
  return out
}
