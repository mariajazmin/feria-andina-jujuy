import { Link } from 'react-router-dom'
import type { Cooperativa } from '../../features/cooperativas/types/cooperativa'

interface CooperativaCardProps {
  cooperativa: Cooperativa
}

export function CooperativaCard({ cooperativa }: CooperativaCardProps) {
  return (
    <article className="cooperativa-card">
      <p className="card-location">{cooperativa.localidad}</p>
      <h3>{cooperativa.nombre}</h3>
      <p>{cooperativa.descripcion}</p>
      <Link to={`/cooperativas/${cooperativa.id}`}>
        Conocer cooperativa
      </Link>
    </article>
  )
}
