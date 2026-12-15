import { Link, Navigate, useParams } from 'react-router-dom'
import { ProductoCard } from '../../../shared/components/ProductoCard'
import { cooperativasMock } from '../services/cooperativas.mock'
import { productosMock } from '../../productos/services/productos.mock'

export function CooperativaDetalle() {
  const { id } = useParams<{ id: string }>()
  const cooperativa = cooperativasMock.find((item) => item.id === id)

  if (!cooperativa) {
    return <Navigate to="/cooperativas" replace />
  }

  const productos = productosMock.filter((producto) =>
    cooperativa.productoIds.includes(producto.id),
  )

  return (
    <div className="cooperativa-detail">
      <section className="cooperativas-intro">
        <Link className="detail-back" to="/cooperativas">
          ← Todas las cooperativas
        </Link>
        <p className="eyebrow">{cooperativa.localidad}</p>
        <h1>{cooperativa.nombre}</h1>
        <p>{cooperativa.descripcion}</p>
      </section>

      <section className="cooperativas-list">
        <div className="section-heading">
          <p className="eyebrow">Productos de {cooperativa.nombre}</p>
          <h2>Lo que hacen con sus manos</h2>
          <p>
            Productos elaborados por esta cooperativa y disponibles en la feria.
          </p>
        </div>

        <div className="productos-grid">
          {productos.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      </section>
    </div>
  )
}
