import cytoscape, { type Core, type ElementDefinition } from 'cytoscape'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { TYPE_COLORS } from '../../lib/constants'
import type { GameObject, ObjectType } from '../../lib/types'
import { useAppStore } from '../../store/useAppStore'
import { MapLegend } from './MapLegend'
import { MapToolbar } from './MapToolbar'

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

function buildElements(objects: GameObject[]): ElementDefinition[] {
  const ids = new Set(objects.map((o) => o.id))
  const degree = new Map<string, number>()
  for (const o of objects) degree.set(o.id, 0)
  for (const o of objects) {
    for (const lid of o.linkedObjectIds) {
      if (ids.has(lid)) {
        degree.set(o.id, (degree.get(o.id) ?? 0) + 1)
        degree.set(lid, (degree.get(lid) ?? 0) + 1)
      }
    }
  }
  const maxDeg = Math.max(1, ...degree.values())

  const nodes: ElementDefinition[] = objects.map((o) => {
    const d = degree.get(o.id) ?? 1
    const t = 0.35 + (0.65 * d) / maxDeg
    const size = 28 + t * 36
    const color = o.color || TYPE_COLORS[o.type]
    return {
      data: {
        id: o.id,
        label: o.name,
        color,
        size,
      },
    }
  })

  const edgeKeys = new Set<string>()
  const edges: ElementDefinition[] = []
  for (const o of objects) {
    for (const lid of o.linkedObjectIds) {
      if (!ids.has(lid)) continue
      const a = o.id < lid ? o.id : lid
      const b = o.id < lid ? lid : o.id
      const key = `${a}--${b}`
      if (edgeKeys.has(key)) continue
      edgeKeys.add(key)
      edges.push({
        data: { id: key, source: a, target: b },
      })
    }
  }

  return [...nodes, ...edges]
}

export function RelationshipMap() {
  const navigate = useNavigate()
  const project = useAppStore((s) => s.project)
  const setSelectedObjectId = useAppStore((s) => s.setSelectedObjectId)

  const [disabledTypes, setDisabledTypes] = useState<Set<ObjectType>>(new Set())
  const [pillarId, setPillarId] = useState<string | null>(null)
  const [layoutMode, setLayoutMode] = useState<'cose' | 'circle'>('cose')

  const containerRef = useRef<HTMLDivElement>(null)
  const cyRef = useRef<Core | null>(null)

  const visibleObjects = useMemo(() => {
    return project.objects.filter((o) => {
      if (disabledTypes.has(o.type)) return false
      if (pillarId && !o.pillarIds.includes(pillarId)) return false
      return true
    })
  }, [project.objects, disabledTypes, pillarId])

  const enabledTypes = useMemo(() => {
    const s = new Set<ObjectType>()
    for (const t of ALL_TYPES) {
      if (!disabledTypes.has(t)) s.add(t)
    }
    return s
  }, [disabledTypes])

  const runLayout = useCallback((cy: Core) => {
    const name = layoutMode
    cy.layout({
      name,
      animate: true,
      animationDuration: 400,
      fit: true,
      padding: 48,
      ...(name === 'cose'
        ? {
            nodeRepulsion: () => 450000,
            idealEdgeLength: () => 120,
            edgeElasticity: () => 0.2,
          }
        : {}),
    }).run()
  }, [layoutMode])

  const fit = useCallback(() => {
    cyRef.current?.fit(undefined, 64)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const cy = cytoscape({
      container: el,
      elements: [],
      wheelSensitivity: 0.35,
      minZoom: 0.08,
      maxZoom: 2.5,
      style: [
        {
          selector: 'node',
          style: {
            'background-color': 'data(color)',
            label: 'data(label)',
            width: 'data(size)',
            height: 'data(size)',
            'font-size': 11,
            'font-family': 'JetBrains Mono, monospace',
            color: '#e4e4e7',
            'text-outline-color': '#0f0f13',
            'text-outline-width': 3,
            'border-width': 1,
            'border-color': 'rgba(255,255,255,0.15)',
          },
        },
        {
          selector: 'edge',
          style: {
            width: 1.5,
            'line-color': 'rgba(255,255,255,0.14)',
            'curve-style': 'bezier',
            opacity: 0.85,
          },
        },
        {
          selector: 'node.dim',
          style: { opacity: 0.08 },
        },
        {
          selector: 'edge.dim',
          style: { opacity: 0.04 },
        },
        {
          selector: 'node.hl',
          style: {
            'border-width': 3,
            'border-color': '#c4b5fd',
            opacity: 1,
          },
        },
      ],
    })

    cyRef.current = cy

    cy.on('tap', (e) => {
      if (e.target === cy) {
        cy.elements().removeClass('dim hl')
      }
    })

    cy.on('tap', 'node', (e) => {
      const n = e.target
      cy.elements().removeClass('hl')
      n.addClass('hl')
      const nb = n.closedNeighborhood()
      cy.elements().not(nb).addClass('dim')
      nb.removeClass('dim')
    })

    cy.on('dbltap', 'node', (e) => {
      const id = e.target.id()
      setSelectedObjectId(id)
      navigate('/objects', { state: { selectId: id } })
    })

    return () => {
      cy.destroy()
      cyRef.current = null
    }
  }, [navigate, setSelectedObjectId])

  useEffect(() => {
    const cy = cyRef.current
    if (!cy) return

    cy.batch(() => {
      cy.elements().remove()
      cy.add(buildElements(visibleObjects))
    })
    cy.elements().removeClass('dim hl')
    runLayout(cy)
  }, [visibleObjects, layoutMode, runLayout])

  const toggleType = (t: ObjectType) => {
    setDisabledTypes((prev) => {
      const next = new Set(prev)
      if (next.has(t)) next.delete(t)
      else next.add(t)
      return next
    })
  }

  return (
    <div className="relative h-[100vh] w-full min-h-[480px] bg-[#0c0c10]">
      <div ref={containerRef} className="cy-container h-full w-full" />
      <MapToolbar
        disabledTypes={disabledTypes}
        onToggleType={toggleType}
        pillarId={pillarId}
        pillars={project.pillars}
        onPillarChange={setPillarId}
        layoutMode={layoutMode}
        onLayoutToggle={() => setLayoutMode((m) => (m === 'cose' ? 'circle' : 'cose'))}
        onFit={fit}
      />
      <MapLegend enabledTypes={enabledTypes} />
    </div>
  )
}
