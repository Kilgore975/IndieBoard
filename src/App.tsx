import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { MainLayout } from './components/layout/MainLayout'
import { Dashboard } from './components/dashboard/Dashboard'
import { ObjectCatalog } from './components/objects/ObjectCatalog'
import { RelationshipMap } from './components/map/RelationshipMap'
import { PitchView } from './components/pitch/PitchView'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/objects" element={<ObjectCatalog />} />
          <Route path="/map" element={<RelationshipMap />} />
          <Route path="/pitch" element={<PitchView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
