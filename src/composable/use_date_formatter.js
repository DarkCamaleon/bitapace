export function useDateFormatter() {
  const formatDateSlash = (date) => {
    if (!date) return ''
    const d = new Date(date)
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    return `${day}/${month}/${year}`
  }

  const formatYear = (date) => {
    if (!date) return ''
    const d = new Date(date)
    return d.getFullYear()
  }

  const formatISO = (date) => {
    if (!date) return ''
    return new Date(date).toISOString()
  }

  return {
    formatDateSlash,
    formatYear,
    formatISO,
  }
}
