export type Status = '접수중' | '접수예정' | '마감'

const DAY = 24 * 60 * 60 * 1000

export function startOfToday() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

export function parseDate(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function getStatus(start: string, end: string, today: Date): Status {
  if (today < parseDate(start)) return '접수예정'
  if (today > parseDate(end)) return '마감'
  return '접수중'
}

export function daysLeft(end: string, today: Date) {
  return Math.round((parseDate(end).getTime() - today.getTime()) / DAY)
}

export function formatDate(s: string) {
  const d = parseDate(s)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export function statusLabel(start: string, end: string, today: Date) {
  const status = getStatus(start, end, today)
  const left = daysLeft(end, today)
  const label = status === '접수중' ? (left === 0 ? 'D-DAY' : `D-${left}`) : status
  const cls =
    status === '접수중' ? (left <= 7 ? 'badge-urgent' : 'badge-open') : status === '접수예정' ? 'badge-soon' : 'badge-closed'
  return { status, label, cls }
}
