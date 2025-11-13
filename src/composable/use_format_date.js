export function formatDate(fechaStr) {
  if (!fechaStr || typeof fechaStr !== 'string') return null

  const mapMes = {
    // Inglés
    JAN: 0,
    FEB: 1,
    MAR: 2,
    APR: 3,
    MAY: 4,
    JUN: 5,
    JUL: 6,
    AUG: 7,
    SEP: 8,
    OCT: 9,
    NOV: 10,
    DEC: 11,
    // Español
    ENE: 0,
    FEB: 1,
    MAR: 2,
    ABR: 3,
    MAYO: 4,
    MAY: 4,
    JUN: 5,
    JUL: 6,
    AGO: 7,
    SEP: 8,
    OCT: 9,
    NOV: 10,
    DIC: 11,
  }

  const partes = fechaStr.trim().split('-')
  if (partes.length !== 3) return null

  const dia = parseInt(partes[0], 10)
  const mesAbrev = partes[1].toUpperCase()
  let yy = parseInt(partes[2], 10)

  if (Number.isNaN(dia) || Number.isNaN(yy)) return null
  if (!(mesAbrev in mapMes)) return null

  // Regla para años de 2 dígitos:
  // 00–24 => 2000–2024    25–99 => 1925–1999
  const año = yy <= 25 ? 2000 + yy : 1900 + yy
  const mesIndex = mapMes[mesAbrev] // 0..11

  // Formato dd/mm/yyyy con ceros
  const dd = String(dia).padStart(2, '0')
  const mm = String(mesIndex + 1).padStart(2, '0')
  return `${dd}/${mm}/${año}`
}
