import { useMemo, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { BarChart3 } from 'lucide-react'
import { useFacturas } from '../hooks/useFacturas'
import { useClientes } from '../hooks/useClientes'
import { formatearMoneda, formatearFecha } from '../utils/format'
import { TIPOS_PAGO } from '../utils/constants'
import fondoReportes from '../assets/fondo2.png'

const COLORES = ['#059669', '#f59e0b']

export function ReportesPage() {
  const { facturas } = useFacturas()
  const { clientes } = useClientes()
  const [clienteFiltro, setClienteFiltro] = useState('')

  const facturasFiltradas = useMemo(
    () => (clienteFiltro ? facturas.filter((f) => f.clienteId === clienteFiltro) : facturas),
    [facturas, clienteFiltro]
  )

  const datosGrafico = useMemo(() => {
    const totalContado = facturas
      .filter((f) => f.tipoPago === TIPOS_PAGO.CONTADO)
      .reduce((total, f) => total + f.total, 0)
    const totalCredito = facturas
      .filter((f) => f.tipoPago === TIPOS_PAGO.CREDITO)
      .reduce((total, f) => total + f.total, 0)

    return [
      { nombre: 'Contado', valor: totalContado },
      { nombre: 'Crédito', valor: totalCredito },
    ]
  }, [facturas])

  return (
    <>
      <img
        src={fondoReportes}
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-sm opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/40 via-white/25 to-amber-50/40" />

      <div className="relative z-10 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
          <BarChart3 className="text-amber-600" size={20} />
        </div>
        <h1 className="text-2xl font-semibold text-slate-800">Reportes</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5">
          <p className="text-sm font-medium text-emerald-700">Total al contado</p>
          <p className="text-2xl font-semibold text-emerald-900 mt-1">
            {formatearMoneda(datosGrafico[0].valor)}
          </p>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
          <p className="text-sm font-medium text-amber-700">Total a crédito</p>
          <p className="text-2xl font-semibold text-amber-900 mt-1">
            {formatearMoneda(datosGrafico[1].valor)}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="font-semibold text-slate-800 mb-4">Ventas: contado vs crédito</h2>
        {datosGrafico.every((d) => d.valor === 0) ? (
          <p className="text-slate-400 text-sm">Aún no hay facturas para graficar</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={datosGrafico}
                dataKey="valor"
                nameKey="nombre"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
              >
                {datosGrafico.map((_, indice) => (
                  <Cell key={indice} fill={COLORES[indice]} />
                ))}
              </Pie>
              <Tooltip formatter={(valor) => formatearMoneda(valor)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Historial de facturas</h2>
          <select
            className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            value={clienteFiltro}
            onChange={(e) => setClienteFiltro(e.target.value)}
          >
            <option value="">Todos los clientes</option>
            {clientes.map((cliente) => (
              <option key={cliente.id} value={cliente.id}>
                {cliente.nombre}
              </option>
            ))}
          </select>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Tipo de pago</th>
              <th className="px-4 py-3">Total</th>
            </tr>
          </thead>
          <tbody>
            {facturasFiltradas.map((factura) => (
              <tr key={factura.id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">{formatearFecha(factura.fecha)}</td>
                <td className="px-4 py-3">{factura.clienteNombre}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      factura.tipoPago === TIPOS_PAGO.CONTADO
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {factura.tipoPago === TIPOS_PAGO.CONTADO ? 'Contado' : 'Crédito'}
                  </span>
                </td>
                <td className="px-4 py-3">{formatearMoneda(factura.total)}</td>
              </tr>
            ))}
            {facturasFiltradas.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-400">
                  Sin facturas registradas
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </div>
    </>
  )
}