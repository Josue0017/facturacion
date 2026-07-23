import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Receipt } from 'lucide-react'
import { useClientes } from '../hooks/useClientes'
import { useProductos } from '../hooks/useProductos'
import { useFacturas } from '../hooks/useFacturas'
import { Button } from '../components/Button'
import { esNumeroPositivo } from '../utils/validators'
import { formatearMoneda } from '../utils/format'
import { ISV_RATE, TIPOS_PAGO } from '../utils/constants'
import fondoFacturacion from '../assets/fondo4.jpg'

export function FacturacionPage() {
  const { clientes } = useClientes()
  const { productos, descontarExistencias } = useProductos()
  const { agregarFactura } = useFacturas()
  const navigate = useNavigate()

  const [clienteId, setClienteId] = useState('')
  const [tipoPago, setTipoPago] = useState(TIPOS_PAGO.CONTADO)
  const [items, setItems] = useState([])

  const [productoId, setProductoId] = useState('')
  const [cantidad, setCantidad] = useState('')
  const [errorItem, setErrorItem] = useState('')

  function existenciaDisponible(idProducto) {
    const producto = productos.find((p) => p.id === idProducto)
    if (!producto) return 0
    const yaAgregado = items
      .filter((item) => item.productoId === idProducto)
      .reduce((total, item) => total + item.cantidad, 0)
    return producto.existencias - yaAgregado
  }

  function agregarItem() {
    setErrorItem('')

    if (!productoId) {
      setErrorItem('Selecciona un producto')
      return
    }
    if (!esNumeroPositivo(cantidad)) {
      setErrorItem('La cantidad debe ser un número positivo')
      return
    }

    const cantidadNumerica = Number(cantidad)
    const disponible = existenciaDisponible(productoId)

    if (cantidadNumerica > disponible) {
      setErrorItem(`Solo hay ${disponible} unidades disponibles`)
      return
    }

    const producto = productos.find((p) => p.id === productoId)

    setItems((prev) => [
      ...prev,
      {
        productoId,
        nombre: producto.nombre,
        cantidad: cantidadNumerica,
        precioUnitario: producto.precioUnitario,
      },
    ])
    setProductoId('')
    setCantidad('')
  }

  function quitarItem(indice) {
    setItems((prev) => prev.filter((_, i) => i !== indice))
  }

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.cantidad * item.precioUnitario, 0),
    [items]
  )
  const isv = subtotal * ISV_RATE
  const total = subtotal + isv

  function procesarPago() {
    if (!clienteId || items.length === 0) return

    items.forEach((item) => descontarExistencias(item.productoId, item.cantidad))

    agregarFactura({
      clienteId,
      clienteNombre: clientes.find((c) => c.id === clienteId)?.nombre,
      tipoPago,
      items,
      subtotal,
      isv,
      total,
    })

    setClienteId('')
    setTipoPago(TIPOS_PAGO.CONTADO)
    setItems([])
    navigate('/reportes')
  }

  return (
    <>
      <img
        src={fondoFacturacion}
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-sm opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50/40 via-white/25 to-violet-50/40" />

      <div className="relative z-10 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
          <Receipt className="text-violet-600" size={20} />
        </div>
        <h1 className="text-2xl font-semibold text-slate-800">Nueva factura</h1>
      </div>

      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-xl border border-white/80 shadow-xl shadow-slate-300/40 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Cliente</span>
          <select
            className="border border-slate-300 rounded-md px-3 py-2"
            value={clienteId}
            onChange={(e) => setClienteId(e.target.value)}
          >
            <option value="">Selecciona un cliente</option>
            {clientes.map((cliente) => (
              <option key={cliente.id} value={cliente.id}>
                {cliente.nombre}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700">Tipo de pago</span>
          <select
            className="border border-slate-300 rounded-md px-3 py-2"
            value={tipoPago}
            onChange={(e) => setTipoPago(e.target.value)}
          >
            <option value={TIPOS_PAGO.CONTADO}>Contado</option>
            <option value={TIPOS_PAGO.CREDITO}>Crédito</option>
          </select>
        </label>
      </div>

      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-xl border border-white/80 shadow-xl shadow-slate-300/40 flex flex-col gap-4">
        <h2 className="font-semibold text-slate-800">Agregar producto</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <label className="flex flex-col gap-1 text-sm sm:col-span-2">
            <span className="font-medium text-slate-700">Producto</span>
            <select
              className="border border-slate-300 rounded-md px-3 py-2"
              value={productoId}
              onChange={(e) => setProductoId(e.target.value)}
            >
              <option value="">Selecciona un producto</option>
              {productos.map((producto) => (
                <option key={producto.id} value={producto.id}>
                  {producto.nombre} ({existenciaDisponible(producto.id)} disponibles)
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            <span className="font-medium text-slate-700">Cantidad</span>
            <input
              type="number"
              min="1"
              className="border border-slate-300 rounded-md px-3 py-2"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
            />
          </label>
        </div>

        {errorItem && <p className="text-red-600 text-sm">{errorItem}</p>}

        <Button onClick={agregarItem} className="self-start">
          Agregar a la factura
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="px-4 py-3">Producto</th>
              <th className="px-4 py-3">Cantidad</th>
              <th className="px-4 py-3">Precio unitario</th>
              <th className="px-4 py-3">Subtotal</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, indice) => (
              <tr key={indice} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">{item.nombre}</td>
                <td className="px-4 py-3">{item.cantidad}</td>
                <td className="px-4 py-3">{formatearMoneda(item.precioUnitario)}</td>
                <td className="px-4 py-3">{formatearMoneda(item.cantidad * item.precioUnitario)}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    className="text-red-600 hover:underline"
                    onClick={() => quitarItem(indice)}
                  >
                    Quitar
                  </button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-400">
                  Aún no has agregado productos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white/90 backdrop-blur-lg p-6 rounded-xl border border-white/80 shadow-xl shadow-slate-300/40 flex flex-col items-end gap-1 text-sm">
        <div className="flex justify-between w-48">
          <span className="text-slate-500">Subtotal</span>
          <span>{formatearMoneda(subtotal)}</span>
        </div>
        <div className="flex justify-between w-48">
          <span className="text-slate-500">ISV (15%)</span>
          <span>{formatearMoneda(isv)}</span>
        </div>
        <div className="flex justify-between w-48 font-semibold text-slate-800 text-base">
          <span>Total</span>
          <span>{formatearMoneda(total)}</span>
        </div>

        <Button className="mt-4" disabled={!clienteId || items.length === 0} onClick={procesarPago}>
          Procesar pago
        </Button>
      </div>
      </div>
    </>
  )
}