import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAppSelector } from '../../hooks/redux'
import { logoutCurrentUser } from '../../features/auth/services/authService'
import { Button } from '../ui/Button'

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Patients', to: '/patients' },
  { label: 'Analytics', to: '/analytics' },
]

export const AppShell = () => {
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)

  const handleLogout = async () => {
    await logoutCurrentUser()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">CareOps Pro</p>
            <p className="text-xs text-slate-500">{user?.email ?? 'Unknown user'}</p>
          </div>

          <nav
            className="flex items-center gap-2 overflow-x-auto pb-1"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-md px-3 py-2 text-sm transition ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button type="button" variant="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  )
}
