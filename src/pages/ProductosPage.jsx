import { useState } from 'react'
import { Package } from 'lucide-react'
import { useProductos } from '../hooks/useProductos'
import { InputField } from '../components/InputField'
import { Button } from '../components/Button'
import { esCampoRequerido, esNumeroPositivo } from '../utils/validators'
import { formatearMoneda } from '../utils/format'
import fondoProductos from '../assets/fondo3.jpg'

const FORM_VACIO = { nombre: '', existencias: '', precioUnitario: '' }

export function ProductosPage() {
  const { productos, agregarProducto, actualizarProducto, eliminarProducto } = useProductos()
  const [formulario, setFormulario] = useState(FORM_VACIO)
  const [idEnEdicion, setIdEnEdicion] = useState(null)
  const [errores, setErrores] = useState({})

  function validar() {
    const nuevosErrores = {}
    if (!esCampoRequerido(formulario.nombre)) nuevosErrores.nombre = 'El nombre es obligatorio'
    if (!esNumeroPositivo(formulario.existencias))
      nuevosErrores.existencias = 'Debe ser un número positivo'
    if (!esNumeroPositivo(formulario.precioUnitario))
      nuevosErrores.precioUnitario = 'Debe ser un número positivo'
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    if (!validar()) return

    const datos = {
      nombre: formulario.nombre,
      existencias: Number(formulario.existencias),
      precioUnitario: Number(formulario.precioUnitario),
    }

    if (idEnEdicion) {
      actualizarProducto(idEnEdicion, datos)
    } else {
      agregarProducto(datos)
    }

    setFormulario(FORM_VACIO)
    setIdEnEdicion(null)
  }

  function editar(producto) {
    setIdEnEdicion(producto.id)
    setFormulario({
      nombre: producto.nombre,
      existencias: String(producto.existencias),
      precioUnitario: String(producto.precioUnitario),
    })
  }

  function cancelarEdicion() {
    setIdEnEdicion(null)
    setFormulario(FORM_VACIO)
  }

  return (
    <>
      <img
        src={fondoProductos}
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-sm opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/40 via-white/25 to-emerald-50/40" />

      <div className="relative z-10 flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
          <Package className="text-emerald-600" size={20} />
        </div>
        <h1 className="text-2xl font-semibold text-slate-800">Productos</h1>
      </div>

      <form
        onSubmit={manejarEnvio}
        className="bg-white/90 backdrop-blur-lg p-6 rounded-xl border border-white/80 shadow-xl shadow-slate-300/40 grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        <InputField
          label="Nombre"
          value={formulario.nombre}
          onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
          error={errores.nombre}
        />
        <InputField
          label="Existencias"
          type="number"
          min="0"
          value={formulario.existencias}
          onChange={(e) => setFormulario({ ...formulario, existencias: e.target.value })}
          error={errores.existencias}
        />
        <InputField
          label="Precio unitario"
          type="number"
          min="0"
          step="0.01"
          value={formulario.precioUnitario}
          onChange={(e) => setFormulario({ ...formulario, precioUnitario: e.target.value })}
          error={errores.precioUnitario}
        />
        <div className="sm:col-span-3 flex gap-3">
          <Button type="submit">{idEnEdicion ? 'Guardar cambios' : 'Agregar producto'}</Button>
          {idEnEdicion && (
            <Button type="button" variante="secundario" onClick={cancelarEdicion}>
              Cancelar
            </Button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Existencias</th>
              <th className="px-4 py-3">Precio unitario</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">{producto.nombre}</td>
                <td className="px-4 py-3">{producto.existencias}</td>
                <td className="px-4 py-3">{formatearMoneda(producto.precioUnitario)}</td>
                <td className="px-4 py-3 text-right flex gap-2 justify-end">
                  <button
                    type="button"
                    className="text-indigo-600 hover:underline"
                    onClick={() => editar(producto)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="text-red-600 hover:underline"
                    onClick={() => eliminarProducto(producto.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {productos.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-slate-400">
                  Sin productos registrados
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