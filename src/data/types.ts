// Modelo de dados. Já tem id e updatedAt para, no futuro, sincronizar com o cônjuge.
export type Category = 'Moradia' | 'Cartão' | 'Casa e contas' | 'Outros'

export interface Bill {
  id: string
  name: string
  amount: number // em reais
  dueDate: string // 'AAAA-MM-DD'
  category: Category
  fixed: boolean // conta fixa (repete todo mês)
  paidAt: string | null // data em que foi paga, ou null
  updatedAt: string
}
