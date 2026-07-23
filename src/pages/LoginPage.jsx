import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Receipt } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { InputField } from '../components/InputField'
import { Button } from '../components/Button'

export function LoginPage() {
  const { iniciarSesion } = useAuth()
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function manejarEnvio(evento) {
    evento.preventDefault()
    const resultado = iniciarSesion(usuario, password)
    if (!resultado.exito) {
      setError(resultado.error)
      return
    }
    navigate('/facturacion', { replace: true })
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-teal-50 px-4">
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 bg-sky-200/40 rounded-full blur-3xl"
        animate={{ y: [0, 24, 0], x: [0, 16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-24 -right-16 w-80 h-80 bg-teal-200/40 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, -18, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-40 h-40 bg-amber-100/50 rounded-full blur-3xl"
        animate={{ y: [0, 18, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-600 to-teal-500"
        style={{ clipPath: 'polygon(0 0, 0 100%, 62% 100%)' }}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />

      <motion.form
        onSubmit={manejarEnvio}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 p-8 rounded-2xl shadow-2xl shadow-slate-900/20 w-full max-w-sm flex flex-col gap-4"
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-teal-500 to-blue-600" />

        <div className="flex flex-col items-center text-center mb-2 gap-3">
          <motion.div
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center shadow-lg shadow-blue-300/50"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Receipt className="text-white" size={24} />
          </motion.div>
          <div>
            <h1 className="text-xl font-semibold text-slate-800">Sistema de Facturación</h1>
            <p className="text-sm text-slate-500">Inicia sesión para continuar</p>
          </div>
        </div>

        <InputField
          label="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          autoFocus
        />
        <InputField
          label="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <Button type="submit" variante="oceano" className="mt-2">
          Iniciar sesión
        </Button>

        <p className="text-xs text-slate-400 text-center">
          Credenciales de prueba: admin / 123456
        </p>
      </motion.form>
    </div>
  )
}
