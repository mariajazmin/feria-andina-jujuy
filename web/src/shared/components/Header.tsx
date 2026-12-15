import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'

export function Header() {
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <header className="site-header">
      <div className="header-pattern" aria-hidden="true" />
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Ir al inicio">
          <span className="brand-mark" aria-hidden="true">
            FA
          </span>
          <span className="brand-name">Feria Andina</span>
        </Link>

        <form className="search" role="search" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="site-search">
            Buscar productos o cooperativas
          </label>
          <input
            id="site-search"
            type="search"
            placeholder="Buscar productos o cooperativas"
          />
          <button type="submit">Buscar</button>
        </form>

        <nav className="main-nav" aria-label="Navegación principal">
          <Link to="/">Inicio</Link>
          <Link to="/cooperativas">Cooperativas</Link>
          <Link to="/productos">Productos</Link>
          <Link className="nav-login" to="/login">
            Ingresar
          </Link>
        </nav>
      </div>
    </header>
  )
}
