const variantes = {
  primario:
    'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-700 hover:to-violet-700 shadow-sm shadow-indigo-200',
  oceano:
    'bg-gradient-to-r from-blue-600 to-teal-600 text-white hover:from-blue-700 hover:to-teal-700 shadow-sm shadow-blue-200',
  secundario: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
  peligro: 'bg-red-600 text-white hover:bg-red-700 shadow-sm shadow-red-200',
}

export function Button({ variante = 'primario', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variantes[variante]} ${className}`}
      {...props}
    />
  )
}