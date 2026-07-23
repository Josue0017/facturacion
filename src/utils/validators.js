export function esCampoRequerido(valor) {
  return typeof valor === 'string' ? valor.trim().length > 0 : valor !== null && valor !== undefined
}

export function esNumeroPositivo(valor) {
  const numero = Number(valor)
  return !Number.isNaN(numero) && numero > 0
}