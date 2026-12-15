import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-pattern" aria-hidden="true" />
      <div className="footer-inner">
        <section className="footer-about">
          <h2>Feria Andina Jujuy</h2>
          <p>
            Un espacio para conocer y apoyar el trabajo de cooperativas de
            Jujuy y sus productos de origen andino.
          </p>
        </section>

        <section>
          <h3>Visitanos</h3>
          <p>Jujuy, Argentina</p>
          <p>Tradición, comunidad y cultura.</p>
        </section>

        <section>
          <h3>Explorar</h3>
          <div className="footer-links">
            <Link to="/cooperativas">Cooperativas</Link>
            <Link to="/productos">Productos</Link>
            <Link to="/login">Ingresar</Link>
          </div>
        </section>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Feria Andina Jujuy
      </p>
    </footer>
  )
}
