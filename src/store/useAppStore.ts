import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_FIELDS_BY_TYPE, TYPE_COLORS } from '../lib/constants'
import type { CustomField, DesignPillar, GameObject, Project } from '../lib/types'
import { generateId, nowIso, type CatalogFilters } from '../lib/utils'
import { createSeedProject } from './seedData'

export interface AppStore {
  project: Project

  addObject: (obj: Omit<GameObject, 'id' | 'createdAt' | 'updatedAt'>) => string
  updateObject: (id: string, updates: Partial<GameObject>) => void
  deleteObject: (id: string) => void

  linkObjects: (id1: string, id2: string) => void
  unlinkObjects: (id1: string, id2: string) => void

  addPillar: (pillar: Omit<DesignPillar, 'id'>) => void
  updatePillar: (id: string, updates: Partial<DesignPillar>) => void
  deletePillar: (id: string) => void

  updateProject: (updates: Partial<Pick<Project, 'name' | 'description' | 'genre' | 'targetPlatform'>>) => void

  filters: CatalogFilters
  setFilters: (filters: Partial<CatalogFilters>) => void
  clearFilters: () => void

  selectedObjectId: string | null
  setSelectedObjectId: (id: string | null) => void
}

const defaultFilters: CatalogFilters = {
  search: '',
  types: [],
  tags: [],
  pillarId: null,
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      project: createSeedProject(),
      filters: { ...defaultFilters },
      selectedObjectId: null,

      addObject: (obj) => {
        const id = generateId()
        const ts = nowIso()
        const newObj: GameObject = {
          ...obj,
          id,
          createdAt: ts,
          updatedAt: ts,
          fields: obj.fields.map((f) => ({ ...f, id: f.id || generateId() })),
        }
        set((s) => ({
          project: {
            ...s.project,
            objects: [...s.project.objects, newObj],
            updatedAt: ts,
          },
        }))
        return id
      },

      updateObject: (id, updates) => {
        const ts = nowIso()
        set((s) => ({
          project: {
            ...s.project,
            updatedAt: ts,
            objects: s.project.objects.map((o) =>
              o.id === id ? { ...o, ...updates, updatedAt: ts } : o,
            ),
          },
        }))
      },

      deleteObject: (id) => {
        const ts = nowIso()
        set((s) => {
          const nextObjects = s.project.objects
            .filter((o) => o.id !== id)
            .map((o) => {
              const hadLink = o.linkedObjectIds.includes(id)
              return {
                ...o,
                linkedObjectIds: o.linkedObjectIds.filter((lid) => lid !== id),
                updatedAt: hadLink ? ts : o.updatedAt,
              }
            })
          return {
            project: {
              ...s.project,
              objects: nextObjects,
              updatedAt: ts,
            },
            selectedObjectId: s.selectedObjectId === id ? null : s.selectedObjectId,
          }
        })
      },

      linkObjects: (id1, id2) => {
        if (id1 === id2) return
        const ts = nowIso()
        set((s) => ({
          project: {
            ...s.project,
            updatedAt: ts,
            objects: s.project.objects.map((o) => {
              if (o.id === id1 && !o.linkedObjectIds.includes(id2)) {
                return { ...o, linkedObjectIds: [...o.linkedObjectIds, id2], updatedAt: ts }
              }
              if (o.id === id2 && !o.linkedObjectIds.includes(id1)) {
                return { ...o, linkedObjectIds: [...o.linkedObjectIds, id1], updatedAt: ts }
              }
              return o
            }),
          },
        }))
      },

      unlinkObjects: (id1, id2) => {
        const ts = nowIso()
        set((s) => ({
          project: {
            ...s.project,
            updatedAt: ts,
            objects: s.project.objects.map((o) => {
              if (o.id === id1 || o.id === id2) {
                return {
                  ...o,
                  linkedObjectIds: o.linkedObjectIds.filter((lid) => lid !== (o.id === id1 ? id2 : id1)),
                  updatedAt: ts,
                }
              }
              return o
            }),
          },
        }))
      },

      addPillar: (pillar) => {
        const ts = nowIso()
        const p: DesignPillar = { ...pillar, id: generateId() }
        set((s) => ({
          project: {
            ...s.project,
            pillars: [...s.project.pillars, p],
            updatedAt: ts,
          },
        }))
      },

      updatePillar: (id, updates) => {
        const ts = nowIso()
        set((s) => ({
          project: {
            ...s.project,
            updatedAt: ts,
            pillars: s.project.pillars.map((p) => (p.id === id ? { ...p, ...updates } : p)),
          },
        }))
      },

      deletePillar: (id) => {
        const ts = nowIso()
        set((s) => ({
          project: {
            ...s.project,
            updatedAt: ts,
            pillars: s.project.pillars.filter((p) => p.id !== id),
            objects: s.project.objects.map((o) => ({
              ...o,
              pillarIds: o.pillarIds.filter((pid) => pid !== id),
              updatedAt: o.pillarIds.includes(id) ? ts : o.updatedAt,
            })),
          },
        }))
      },

      updateProject: (updates) => {
        const ts = nowIso()
        set((s) => ({
          project: {
            ...s.project,
            ...updates,
            updatedAt: ts,
          },
        }))
      },

      setFilters: (f) =>
        set((s) => ({
          filters: { ...s.filters, ...f },
        })),

      clearFilters: () => set({ filters: { ...defaultFilters } }),

      setSelectedObjectId: (id) => set({ selectedObjectId: id }),
    }),
    {
      name: 'gameforge-storage',
      partialize: (s) => ({ project: s.project }),
    },
  ),
)

/** Build a new game object template with default fields for a type */
export function createObjectTemplate(
  type: GameObject['type'],
  name: string,
  description: string,
  color: string,
): Omit<GameObject, 'id' | 'createdAt' | 'updatedAt'> {
  const fields: CustomField[] = DEFAULT_FIELDS_BY_TYPE[type].map((f) => ({
    id: generateId(),
    label: f.label,
    value: f.value,
    fieldType: f.fieldType,
  }))
  return {
    type,
    name,
    description,
    fields,
    tags: [],
    pillarIds: [],
    linkedObjectIds: [],
    imageUrl: '',
    color: color || TYPE_COLORS[type],
  }
}
