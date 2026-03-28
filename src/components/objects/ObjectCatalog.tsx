import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { ObjectList } from './ObjectList'
import { ObjectDetail } from './ObjectDetail'
import { EmptyState } from '../shared/EmptyState'
import { Shapes } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'

export function ObjectCatalog() {
  const location = useLocation()
  const selectedObjectId = useAppStore((s) => s.selectedObjectId)
  const setSelectedObjectId = useAppStore((s) => s.setSelectedObjectId)
  const project = useAppStore((s) => s.project)

  useEffect(() => {
    const st = location.state as { selectId?: string } | null
    if (st?.selectId) {
      setSelectedObjectId(st.selectId)
      window.history.replaceState({}, document.title)
    }
  }, [location.state, setSelectedObjectId])

  const selected = project.objects.find((o) => o.id === selectedObjectId) ?? null

  return (
    <div className="flex h-[calc(100vh-0px)] min-h-0">
      <div className="w-[38%] min-w-[300px] max-w-[480px] shrink-0">
        <ObjectList selectedId={selectedObjectId} onSelect={setSelectedObjectId} />
      </div>
      <div className="min-w-0 flex-1 overflow-hidden bg-gf-bg">
        {selected ? (
          <ObjectDetail key={selected.id} object={selected} />
        ) : (
          <EmptyState
            icon={<Shapes className="mx-auto size-14 opacity-40" />}
            title="Select an object"
            description="Choose an object from the catalog to edit details, or create a new one from the sidebar."
          />
        )}
      </div>
    </div>
  )
}
