export function getInitials(user) {
  if (!user) return ''
  const lowerKeys = Object.keys(user).reduce((acc, key) => {
    acc[key.toLowerCase()] = user[key]
    return acc
  }, {})

  const nombres = lowerKeys.nombres || lowerKeys.nombre || ''
  const apellidos = lowerKeys.primer_apellido || lowerKeys.apellidos || lowerKeys.apellido || ''

  const first = nombres.trim().split(/\s+/)[0]?.[0] || ''
  const last = apellidos.trim().split(/\s+/)[0]?.[0] || ''

  return (first + last).toUpperCase()
}
