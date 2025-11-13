export function calcBirthday(fechaDDMMYYYY) {
  if (!fechaDDMMYYYY || typeof fechaDDMMYYYY !== 'string') return null

  const partes = fechaDDMMYYYY.split('/')
  if (partes.length !== 3) return null

  const dia = parseInt(partes[0], 10)
  const mes = parseInt(partes[1], 10)
  const año = parseInt(partes[2], 10)

  if ([dia, mes, año].some((v) => Number.isNaN(v))) return null

  // Fecha de nacimiento en local midnight (evita desfaces por parseos)
  const fechaNacimiento = new Date(año, mes - 1, dia)
  const hoy = new Date()
  // Truncar 'hoy' a medianoche local para que el cambio ocurra a las 00:00
  const hoyMidnight = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())

  let edad = hoyMidnight.getFullYear() - fechaNacimiento.getFullYear()

  // Fecha del cumpleaños de este año (a medianoche local)
  const cumpleEsteAnio = new Date(hoyMidnight.getFullYear(), fechaNacimiento.getMonth(), fechaNacimiento.getDate())

  // Si hoy (a 00:00) es anterior al cumpleaños de este año, todavía no cumplió.
  if (hoyMidnight < cumpleEsteAnio) edad--

  return edad
}
