import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'

export function useProductos() {
  const [productos, setProductos] = useLocalStorage(STORAGE_KEYS.PRODUCTOS, [])

  function agregarProducto(producto) {
    const nuevoProducto = { id: crypto.randomUUID(), ...producto }
    setProductos((prev) => [...prev, nuevoProducto])
  }

  function actualizarProducto(id, datos) {
    setProductos((prev) => prev.map((p) => (p.id === id ? { ...p, ...datos } : p)))
  }

  function eliminarProducto(id) {
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }

  function descontarExistencias(id, cantidad) {
    setProductos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, existencias: p.existencias - cantidad } : p))
    )
  }

  return { productos, agregarProducto, actualizarProducto, eliminarProducto, descontarExistencias }
}