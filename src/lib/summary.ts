import type { Bill, Category } from '../data/types'
import { parseISO } from './format'

const DAY = 86_400_000

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}
export function daysBetween(a: Date, b: Date) {
  return Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / DAY)
}

/** Tudo que a tela Início mostra, calculado a partir das contas. */
export function summarize(bills: Bill[], today: Date) {
  const inMonth = bills.filter((b) => {
    const d = parseISO(b.dueDate)
    return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
  })
  const paid = inMonth.filter((b) => b.paidAt)
  const open = inMonth.filter((b) => !b.paidAt)

  const overdue = bills
    .filter((b) => !b.paidAt && daysBetween(parseISO(b.dueDate), today) > 0)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  const upcoming = bills
    .filter((b) => {
      const diff = daysBetween(today, parseISO(b.dueDate))
      return !b.paidAt && diff >= 0 && diff <= 14
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  const total = inMonth.reduce((s, b) => s + b.amount, 0)
  const byCategory = new Map<Category, number>()
  for (const b of inMonth) byCategory.set(b.category, (byCategory.get(b.category) ?? 0) + b.amount)
  const categories = [...byCategory.entries()]
    .map(([name, value]) => ({ name, value, pct: total ? value / total : 0 }))
    .sort((a, b) => b.value - a.value)

  const biggest = [...inMonth].sort((a, b) => b.amount - a.amount)[0]

  return {
    count: inMonth.length,
    paidCount: paid.length,
    paidTotal: paid.reduce((s, b) => s + b.amount, 0),
    openTotal: open.reduce((s, b) => s + b.amount, 0),
    overdue,
    upcoming,
    categories,
    biggest,
    next: upcoming[0],
  }
}
