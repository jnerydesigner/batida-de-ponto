import { Outlet } from 'react-router'

import { AppFooter } from './app-footer'
import { AppHeader } from './app-header'

export function AppLayout() {
  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="page-shell py-8">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  )
}
