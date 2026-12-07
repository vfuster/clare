import type { Bill, Category } from './types'

// Contas de exemplo, montadas sempre em relação ao dia de hoje.
// Na próxima etapa elas vêm do armazenamento do celular (IndexedDB).
function day(offset: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return toISO(d)
}
export function toISO(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

let n = 0
function bill(name: string, amount: number, offset: number, category: Category, paid = false): Bill {
  return {
    id: `b${++n}`,
    name,
    amount,
    dueDate: day(offset),
    category,
    fixed: true,
    paidAt: paid ? day(offset) : null,
    updatedAt: new Date().toISOString(),
  }
}

export const sampleBills: Bill[] = [
  bill('Aluguel', 2350, -5, 'Moradia', true),
  bill('Água', 98.4, -1, 'Casa e contas'),
  bill('Energia', 290, 2, 'Casa e contas'),
  bill('Internet', 120, 5, 'Casa e contas'),
  bill('Condomínio', 680, 3, 'Moradia'),
  bill('Cartão', 1842, 8, 'Cartão'),
  bill('Streaming', 56, 11, 'Outros'),
  bill('Seguro', 310, 13, 'Outros'),
  bill('Gás', 85, 16, 'Casa e contas'),
]
