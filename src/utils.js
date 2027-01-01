const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

export function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-')
  return `${parseInt(day, 10)} de ${MONTHS[parseInt(month, 10) - 1]}, ${year}`
}

export function monthKey(dateStr) {
  const [y, m] = dateStr.split('-')
  return `${y}-${m}`
}
