import { useState } from 'react'
import { Users } from 'lucide-react'
import { useClientes } from '../hooks/useClientes'
import { InputField } from '../components/InputField'
import { Button } from '../components/Button'
import { esCampoRequerido } from '../utils/validators'
import fondoClientes from '../assets/fondo1.jpg'

const FORM_VACIO = { nombre: '', rtn: '' }

export function ClientesPage() {
  const { clientes, agregarCliente, actualizarCliente, eliminarCliente } = useClientes()
  const [formulario, setFormulario] = useState(FORM_VACIO)
  const [idEnEdicion, setIdEnEdicion] = useState(null)
  const [errores, setErrores] = useState({})

  function validar() {
    const nuevosErrores = {}
    if (!esCampoRequerido(formulario.nombre)) nuevosErrores.nombre = 'El nombre es obligatorio'
    if (!esCampoRequerido(formulario.rtn)) nuevosErrores.rtn = 'El RTN es obligatorio'
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  function manejarEnvio(evento) {
    evento.preventDefault()
    if (!validar()) return

    if (idEnEdicion) {
      actualizarCliente(idEnEdicion, formulario)
    } else {
      agregarCliente(formulario)
    }

    setFormulario(FORM_VACIO)
    setIdEnEdicion(null)
  }

  function editar(cliente) {
    setIdEnEdicion(cliente.id)
    setFormulario({ nombre: cliente.nombre, rtn: cliente.rtn })
  }

  function cancelarEdicion() {
    setIdEnEdicion(null)
    setFormulario(FORM_VACIO)
  }

  return (
    <>
      <img
        src={fondoClientes}
        alt=""
        className="absolute inset-0 w-full h-full object-cover blur-sm opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-white/25 to-blue-50/40" />

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <Users className="text-blue-600" size={20} />
          </div>
          <h1 className="text-2xl font-semibold text-slate-800">Clientes</h1>
        </div>

      <form
        onSubmit={manejarEnvio}
        className="bg-white/90 backdrop-blur-lg p-6 rounded-xl border border-white/80 shadow-xl shadow-slate-300/40 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <InputField
          label="Nombre"
          value={formulario.nombre}
          onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
          error={errores.nombre}
        />
        <InputField
          label="RTN"
          value={formulario.rtn}
          onChange={(e) => setFormulario({ ...formulario, rtn: e.target.value })}
          error={errores.rtn}
        />
        <div className="sm:col-span-2 flex gap-3">
          <Button type="submit">{idEnEdicion ? 'Guardar cambios' : 'Agregar cliente'}</Button>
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
              <th className="px-4 py-3">RTN</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((cliente) => (
              <tr key={cliente.id} className="border-t border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3">{cliente.nombre}</td>
                <td className="px-4 py-3">{cliente.rtn}</td>
                <td className="px-4 py-3 text-right flex gap-2 justify-end">
                  <button
                    type="button"
                    className="text-indigo-600 hover:underline"
                    onClick={() => editar(cliente)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="text-red-600 hover:underline"
                    onClick={() => eliminarCliente(cliente.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {clientes.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-slate-400">
                  Sin clientes registrados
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