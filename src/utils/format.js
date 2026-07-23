export function formatearMoneda(valor) {
  return new Intl.NumberFormat('es-HN', {
    style: 'currency',
    currency: 'HNL',
  }).format(valor)
}

export function formatearFecha(fechaIso) {
  return new Date(fechaIso).toLocaleDateString('es-HN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}