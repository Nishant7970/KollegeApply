import { Link, NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/sunrise', label: 'Sunrise University' },
  { to: '/amity', label: 'Amity University' },
] as const

const navClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition md:text-sm',
    isActive
      ? 'bg-slate-900 text-white shadow-card shadow-slate-900/25'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  ].join(' ')

export const SiteHeader = () => (
  <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
      <Link to="/sunrise" className="font-display text-lg font-semibold text-slate-900 md:text-xl">
        KollegeApply
      </Link>
      <nav className="flex items-center gap-2 md:gap-3">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={navClassName}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  </header>
)

