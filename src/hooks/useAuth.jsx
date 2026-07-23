import { createContext, useContext, useState } from 'react'
import { STORAGE_KEYS, CREDENCIALES_VALIDAS } from '../utils/constants'
import { generarTokenSimulado } from '../utils/token'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN))

  function iniciarSesion(usuario, password) {
    const esValido =
      usuario === CREDENCIALES_VALIDAS.usuario && password === CREDENCIALES_VALIDAS.password

    if (!esValido) {
      return { exito: false, error: 'Usuario o contraseña incorrectos' }
    }

    const nuevoToken = generarTokenSimulado(usuario)
    localStorage.setItem(STORAGE_KEYS.TOKEN, nuevoToken)
    setToken(nuevoToken)
    return { exito: true }
  }

  function cerrarSesion() {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    setToken(null)
  }

  const valor = {
    estaAutenticado: Boolean(token),
    iniciarSesion,
    cerrarSesion,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return contexto
}