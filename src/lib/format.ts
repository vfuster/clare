const brl = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const brl0 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })

export const money = (v: number) => `R$ ${brl.format(v)}`
export const moneyShort = (v: number) => brl0.format(v)

/** Separa 4738.45 em { int: '4.738', cents: ',45' } para o número grande. */
export function splitMoney(v: number) {
  const [int, cents] = brl.format(v).split(',')
  return { int, cents: `,${cents}` }
}

export function parseISO(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function longDate(d: Date): string {
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
    .replace('-feira', '')
}

export function monthName(d: Date): string {
  return d.toLocaleDateString('pt-BR', { month: 'long' })
}

export function greeting(d: Date): string {
  const h = d.getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

/** "venceu ontem", "venceu há 3 dias" */
export function overdueText(days: number): string {
  return days === 1 ? 'venceu ontem' : `venceu há ${days} dias`
}
