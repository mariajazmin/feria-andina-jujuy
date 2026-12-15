import { Link } from 'react-router-dom'

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero-pattern" aria-hidden="true" />
      <div className="home-hero-content">
        <p className="eyebrow">Productos hechos con identidad</p>
        <h1>Feria Andina Jujuy</h1>
        <p className="home-hero-text">
          Conocé el trabajo de cooperativas jujeñas y descubrí tejidos,
          cerámica, alimentos e hierbas de origen andino.
        </p>
        <div className="home-hero-actions">
          <Link className="button button-primary" to="/productos">
            Ver productos
          </Link>
          <Link className="button button-secondary" to="/cooperativas">
            Conocer cooperativas
          </Link>
        </div>
      </div>
      <div className="home-hero-symbol" aria-hidden="true">
        <span>Jujuy</span>
      </div>
    </section>
  )
}
