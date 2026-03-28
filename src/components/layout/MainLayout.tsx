import { useState } from 'react'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'
import { CreateObjectModal } from '../objects/CreateObjectModal'

export type LayoutOutletContext = {
  openCreateModal: () => void
}

export function MainLayout() {
  const [createOpen, setCreateOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-gf-bg">
      <Sidebar onQuickCreate={() => setCreateOpen(true)} />
      <main className="min-h-screen flex-1 overflow-auto border-l border-gf-border">
        <Outlet context={{ openCreateModal: () => setCreateOpen(true) } satisfies LayoutOutletContext} />
      </main>
      <CreateObjectModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  )
}
