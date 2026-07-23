import { NavLink } from 'react-router-dom'
import { Users, Package, Receipt, BarChart3, LogOut } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

const ESTILOS_COLOR = {
  blue: { icono: 'text-blue-500', activo: 'bg-blue-50 text-blue-700' },
  emerald: { icono: 'text-emerald-500', activo: 'bg-emerald-50 text-emerald-700' },
  violet: { icono: 'text-violet-500', activo: 'bg-violet-50 text-violet-700' },
  amber: { icono: 'text-amber-500', activo: 'bg-amber-50 text-amber-700' },
}

const enlaces = [
  { ruta: '/clientes', etiqueta: 'Clientes', Icono: Users, color: 'blue' },
  { ruta: '/productos', etiqueta: 'Productos', Icono: Package, color: 'emerald' },
  { ruta: '/facturacion', etiqueta: 'Facturación', Icono: Receipt, color: 'violet' },
  { ruta: '/reportes', etiqueta: 'Reportes', Icono: BarChart3, color: 'amber' },
]

export function Sidebar() {
  const { cerrarSesion } = useAuth()

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="px-6 py-5 border-b border-slate-200 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
          <Receipt className="text-white" size={16} />
        </div>
        <span className="text-base font-semibold text-slate-800">Facturación</span>
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {enlaces.map(({ ruta, etiqueta, Icono, color }) => {
          const estilos = ESTILOS_COLOR[color]
          return (
            <NavLink
              key={ruta}
              to={ruta}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? estilos.activo : 'text-slate-600 hover:bg-slate-100'
                }`
              }
            >
              <Icono size={18} className={estilos.icono} />
              {etiqueta}
            </NavLink>
          )
        })}
      </nav>

      <div className="px-3 py-4 border-t border-slate-200">
        <button
          type="button"
          onClick={cerrarSesion}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-colors"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
