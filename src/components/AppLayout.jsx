import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const { estaAutenticado } = useAuth()

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="relative flex-1 overflow-hidden">
        <main className="max-w-6xl mx-auto w-full p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}