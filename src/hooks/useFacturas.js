import { useLocalStorage } from './useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'

export function useFacturas() {
  const [facturas, setFacturas] = useLocalStorage(STORAGE_KEYS.FACTURAS, [])

  function agregarFactura(factura) {
    const nuevaFactura = { id: crypto.randomUUID(), fecha: new Date().toISOString(), ...factura }
    setFacturas((prev) => [...prev, nuevaFactura])
    return nuevaFactura
  }

  return { facturas, agregarFactura }
}