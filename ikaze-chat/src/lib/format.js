export function formatTime(date) {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function formatDay(date) {
  const day = new Date(date)
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)

  if (day.toDateString() === new Date().toDateString()) return 'Today'
  if (day.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return day.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' })
}

// Gives each person their own colour. The same id always gets the same colour.
const COLORS = ['#a3341f', '#7a3fa0', '#1d5fb0', '#946200', '#1f7a4d', '#b02a6b', '#4b52b8', '#0b6e7f']

export function colorFor(id) {
  let sum = 0
  for (const letter of id) sum += letter.charCodeAt(0)
  return COLORS[sum % COLORS.length]
}
