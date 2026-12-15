import { CooperativaCard } from '../../../shared/components/CooperativaCard'
import { HomeHero } from '../../../shared/components/HomeHero'
import { ProductoCard } from '../../../shared/components/ProductoCard'
import { cooperativasMock } from '../services/cooperativas.mock'
import { productosMock } from '../../productos/services/productos.mock'

export function Home() {
  const cooperativasDestacadas = cooperativasMock.slice(0, 3)
  const productosDestacados = productosMock.slice(0, 6)

  return (
    <div className="home-page">
      <HomeHero />

      <section className="home-section">
        <div className="section-heading">
          <p className="eyebrow">Hecho por nuestra gente</p>
          <h2>Cooperativas destacadas</h2>
          <p>
            Conocé organizaciones de distintos puntos de Jujuy que trabajan
            con tradición y compromiso.
          </p>
        </div>
        <div className="cooperativas-grid">
          {cooperativasDestacadas.map((cooperativa) => (
            <CooperativaCard
              key={cooperativa.id}
              cooperativa={cooperativa}
            />
          ))}
        </div>
      </section>

      <section className="home-section home-section-products">
        <div className="section-heading">
          <p className="eyebrow">Sabores, colores y manos jujeñas</p>
          <h2>Productos destacados</h2>
          <p>
            Una selección de piezas y alimentos elaborados por cooperativas
            de la región.
          </p>
        </div>
        <div className="productos-grid">
          {productosDestacados.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      </section>
    </div>
  )
}
