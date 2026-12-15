import type { Producto } from '../../features/productos/types/producto'

interface ProductoCardProps {
  producto: Producto
}

const formatoPrecio = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export function ProductoCard({ producto }: ProductoCardProps) {
  return (
    <article className="producto-card">
      <img src={producto.imagen} alt={producto.nombre} />
      <div className="producto-card-content">
        <p className="card-category">{producto.categoria}</p>
        <h3>{producto.nombre}</h3>
        <p className="card-price">{formatoPrecio.format(producto.precio)}</p>
      </div>
    </article>
  )
}
