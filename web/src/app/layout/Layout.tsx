import { Outlet } from 'react-router-dom'
import { Footer } from '../../shared/components/Footer'
import { Header } from '../../shared/components/Header'

export function Layout() {
  return (
    <div className="site-shell">
      <Header />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
