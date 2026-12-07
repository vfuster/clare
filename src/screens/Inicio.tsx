import { useState } from 'react'
import { BrandIcon } from '../components/BrandIcon'
import { TabBar } from '../components/TabBar'
import { sampleBills, toISO } from '../data/sample'
import type { Bill } from '../data/types'
import {
  greeting, longDate, money, moneyShort, monthName, overdueText, parseISO, splitMoney,
} from '../lib/format'
import { daysBetween, summarize } from '../lib/summary'
import './Inicio.css'

const CATEGORY_COLOR: Record<string, string> = {
  Moradia: 'var(--acc)',
  Cartão: 'var(--amber)',
  'Casa e contas': 'var(--red)',
  Outros: 'var(--neutral)',
}

export function Inicio() {
  // useState guarda as contas; ao marcar "Paguei", a tela recalcula sozinha.
  const [bills, setBills] = useState<Bill[]>(sampleBills)
  const today = new Date()
  const s = summarize(bills, today)
  const total = splitMoney(s.openTotal)

  function markPaid(id: string) {
    const now = new Date()
    setBills((prev) =>
      prev.map((b) => (b.id === id ? { ...b, paidAt: toISO(now), updatedAt: now.toISOString() } : b)),
    )
  }

  const late = s.overdue[0]
  const maxUpcoming = Math.max(1, ...s.upcoming.map((b) => b.amount))

  return (
    <div className="inicio">
      <header className="inicio-head">
        <div>
          <p className="eyebrow">{longDate(today)}</p>
          <h1>{greeting(today)}</h1>
        </div>
        <BrandIcon size={32} />
      </header>

      <section className="hero">
        <p className="eyebrow">Falta pagar em {monthName(today)}</p>
        <p className="hero-total">
          <span className="cur">R$</span>
          <span className="int">{total.int}</span>
          <span className="cents">{total.cents}</span>
        </p>
        <div className="progress">
          {Array.from({ length: s.count }, (_, i) => (
            <span key={i} className={i < s.paidCount ? 'on' : ''} />
          ))}
        </div>
        <div className="progress-legend">
          <span>{s.paidCount} de {s.count} contas pagas</span>
          <span>já pago {money(s.paidTotal)}</span>
        </div>
      </section>

      {late && (
        <section className="alert">
          <div>
            <strong>{late.name} {overdueText(daysBetween(parseISO(late.dueDate), today))}</strong>
            <p>{money(late.amount)} · sem pressa, é só marcar quando pagar</p>
          </div>
          <button className="btn-acc" onClick={() => markPaid(late.id)}>Paguei</button>
        </section>
      )}

      <section>
        <div className="section-head">
          <p className="eyebrow">Próximos 14 dias</p>
          <a className="link">Ver agenda</a>
        </div>
        <ol className="timeline">
          {s.upcoming.slice(0, 6).map((b) => {
            const diff = daysBetween(today, parseISO(b.dueDate))
            const tone = diff <= 3 ? 'amber' : 'muted'
            const r = 6 + Math.round((b.amount / maxUpcoming) * 3)
            return (
              <li key={b.id} title={b.name}>
                <span className="t-day">{parseISO(b.dueDate).getDate()}</span>
                <span className={`t-dot ${tone}`} style={{ width: r * 2, height: r * 2 }} />
                <span className="t-amt">{moneyShort(b.amount)}</span>
              </li>
            )
          })}
        </ol>
      </section>

      <section>
        <div className="section-head">
          <p className="eyebrow">Por categoria</p>
          <span className="muted-sm">{monthName(today).slice(0, 3)}</span>
        </div>
        <div className="cat-bar">
          {s.categories.map((c) => (
            <span key={c.name} style={{ flexGrow: c.pct, background: CATEGORY_COLOR[c.name] }} />
          ))}
        </div>
        <div className="cat-legend">
          {s.categories.slice(0, 3).map((c) => (
            <span key={c.name}>
              <b>{c.name}</b> {Math.round(c.pct * 100)}%
            </span>
          ))}
        </div>
      </section>

      <hr />

      <section>
        <p className="eyebrow">Seu mês</p>
        <div className="stats">
          {s.biggest && (
            <div>
              <p className="eyebrow">Maior conta</p>
              <p className="stat">R$ {moneyShort(s.biggest.amount)}</p>
              <p className="muted-sm">{s.biggest.name}</p>
            </div>
          )}
          {s.next && (
            <div>
              <p className="eyebrow">Próxima a vencer</p>
              <p className="stat">R$ {moneyShort(s.next.amount)}</p>
              <p className="muted-sm">{s.next.name} · dia {parseISO(s.next.dueDate).getDate()}</p>
            </div>
          )}
        </div>
      </section>

      <TabBar active="inicio" />
    </div>
  )
}
