import { nanoid } from 'nanoid'
import type { GameObject, ObjectType } from './types'

export function generateId(): string {
  return nanoid()
}

export function nowIso(): string {
  return new Date().toISOString()
}

export function formatRelativeTime(iso: string): string {
  const d = new Date(iso)
  const diff = Date.now() - d.getTime()
  const sec = Math.floor(diff / 1000)
  if (sec < 60) return 'just now'
  const min = Math.floor(sec / 60)
  if (min < 60) return `${min}m ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr}h ago`
  const day = Math.floor(hr / 24)
  if (day < 7) return `${day}d ago`
  return d.toLocaleDateString()
}

export interface CatalogFilters {
  search: string
  types: ObjectType[]
  tags: string[]
  pillarId: string | null
}

export function filterObjects(
  objects: GameObject[],
  filters: CatalogFilters,
): GameObject[] {
  let list = objects

  if (filters.types.length > 0) {
    list = list.filter((o) => filters.types.includes(o.type))
  }

  if (filters.tags.length > 0) {
    list = list.filter((o) =>
      filters.tags.every((t) => o.tags.some((tag) => tag.toLowerCase() === t.toLowerCase())),
    )
  }

  if (filters.pillarId) {
    list = list.filter((o) => o.pillarIds.includes(filters.pillarId!))
  }

  const q = filters.search.trim().toLowerCase()
  if (q) {
    list = list.filter((o) => {
      if (o.name.toLowerCase().includes(q)) return true
      if (o.description.toLowerCase().includes(q)) return true
      if (o.tags.some((t) => t.toLowerCase().includes(q))) return true
      if (o.fields.some((f) => f.value.toLowerCase().includes(q) || f.label.toLowerCase().includes(q)))
        return true
      return false
    })
  }

  return list
}

/** Parse [[Name]] wiki links from markdown-ish text */
export const WIKI_LINK_REGEX = /\[\[([^\]]+)\]\]/g

export function extractWikiLinkNames(text: string): string[] {
  const names: string[] = []
  let m: RegExpExecArray | null
  const re = /\[\[([^\]]+)\]\]/g
  while ((m = re.exec(text)) !== null) {
    names.push(m[1].trim())
  }
  return names
}
