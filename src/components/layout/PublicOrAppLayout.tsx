import { Outlet, Link } from 'react-router-dom'
import { useAuthStore } from '@/hooks/useAuthStore'
import { AppShell } from './AppShell'
import { Footer } from './Footer'

export function PublicOrAppLayout() {
  const { user, session } = useAuthStore()

  if (user || session) {
    return <AppShell />
  }

  return (
    <div className="app-shell flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-[--primary] focus:text-white focus:px-3 focus:py-2 focus:rounded-lg focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <header className="bg-white border-b border-[--outline-v] px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <Link to="/auth" className="font-bold text-lg text-[--primary] no-underline">
          FuturePath
        </Link>
        <Link to="/auth" className="btn btn-primary btn-sm no-underline">
          Sign In
        </Link>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
