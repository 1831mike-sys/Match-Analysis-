import { NavLink, Outlet } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/competitions', label: 'Competitions' },
  { to: '/teams', label: 'All Teams' },
  { to: '/live-video', label: 'Live Video' },
  { to: '/match-analysis', label: 'Match Analysis' },
  { to: '/robot-tracking', label: 'Robot Tracking' },
  { to: '/strategy-recognition', label: 'Strategy Recognition' },
  { to: '/alliance-compatibility', label: 'Alliance Compatibility' },
  { to: '/database', label: 'Database' },
  { to: '/settings', label: 'Settings' },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 border-r border-navy-700 bg-navy-900 md:flex md:flex-col">
        <div className="px-5 py-6">
          <div className="text-lg font-bold tracking-tight text-white">
            1831M <span className="text-brand-greenLight">Intelligence</span>
          </div>
          <div className="mt-1 text-xs text-slate-400">VEX tactical intelligence platform</div>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-green/15 text-brand-greenLight'
                    : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-5 py-4 text-xs text-slate-500">$0 infrastructure budget</div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
