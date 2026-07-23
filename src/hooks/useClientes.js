import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'

export function useClientes() {
  const [clientes, setClientes] = useLocalStorage(STORAGE_KEYS.CLIENTES, [])

  function agregarCliente(cliente) {
    const nuevoCliente = { id: crypto.randomUUID(), ...cliente }
    setClientes((prev) => [...prev, nuevoCliente])
  }

  function actualizarCliente(id, datos) {
    setClientes((prev) => prev.map((c) => (c.id === id ? { ...c, ...datos } : c)))
  }

  function eliminarCliente(id) {
    setClientes((prev) => prev.filter((c) => c.id !== id))
  }

  return { clientes, agregarCliente, actualizarCliente, eliminarCliente }
}