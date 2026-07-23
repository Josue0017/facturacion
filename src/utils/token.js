export function generarTokenSimulado(usuario) {
  const header = btoa(JSON.stringify({ alg: 'simulado', tipo: 'JWT' }))
  const payload = btoa(JSON.stringify({ usuario, iat: Date.now() }))
  const firma = Math.random().toString(36).slice(2)
  return `${header}.${payload}.${firma}`
}