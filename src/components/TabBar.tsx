import './TabBar.css'

const tabs = [
  { id: 'inicio', label: 'Início', d: 'M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z' },
  { id: 'agenda', label: 'Agenda', d: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4' },
  null, // espaço do botão +
  { id: 'contas', label: 'Contas', d: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01' },
  { id: 'pessoas', label: 'Pessoas', d: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-3.4 3.2-5.3 6.5-5.3s5.9 1.9 6.5 5.3M16 4.5a3.3 3.3 0 0 1 0 6M18 14.8c1.8.6 3 2.2 3.5 5.2' },
]

export function TabBar({ active = 'inicio' }: { active?: string }) {
  return (
    <nav className="tabbar">
      {tabs.map((t, i) =>
        t ? (
          <button key={t.id} className={`tab ${t.id === active ? 'is-active' : ''}`}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path d={t.d} />
            </svg>
            {t.label}
          </button>
        ) : (
          <button key={i} className="tab-add" aria-label="Nova conta">
            <svg width="28" height="28" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        ),
      )}
    </nav>
  )
}
