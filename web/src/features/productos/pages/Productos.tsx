import { useMemo, useState } from 'react'
import './Productos.css'
import { ProductoCard } from '../../../shared/components/ProductoCard'
import { cooperativasMock } from '../../cooperativas/services/cooperativas.mock'
import { productosMock } from '../services/productos.mock'
import type { CategoriaProducto } from '../types/producto'

type FiltroCategoria = 'Todas' | CategoriaProducto

const categorias: FiltroCategoria[] = [
  'Todas',
  'Tejidos',
  'Cerámica',
  'Alimentos',
  'Hierbas',
]

function esCategoriaProducto(value: string): value is CategoriaProducto {
  return (
    value === 'Tejidos' ||
    value === 'Cerámica' ||
    value === 'Alimentos' ||
    value === 'Hierbas'
  )
}

export function Productos() {
  const [categoria, setCategoria] = useState<FiltroCategoria>('Todas')
  const [cooperativaId, setCooperativaId] = useState('Todas')

  const productosFiltrados = useMemo(
    () =>
      productosMock.filter((producto) => {
        const coincideCategoria =
          categoria === 'Todas' || producto.categoria === categoria
        const coincideCooperativa =
          cooperativaId === 'Todas' ||
          producto.cooperativaId === cooperativaId

        return coincideCategoria && coincideCooperativa
      }),
    [categoria, cooperativaId],
  )

  return (
    <div className="productos-page">
      <section className="productos-intro">
        <p className="eyebrow">Productos de Jujuy</p>
        <h1>Productos andinos</h1>
        <p>
          Explorá tejidos, cerámica, alimentos e hierbas elaborados por
          cooperativas de la provincia.
        </p>
      </section>

      <section className="productos-list">
        <div className="productos-filters">
          <div>
            <label htmlFor="categoria">Categoría</label>
            <select
              id="categoria"
              value={categoria}
              onChange={(event) => {
                const value = event.target.value

                if (value === 'Todas') {
                  setCategoria('Todas')
                } else if (esCategoriaProducto(value)) {
                  setCategoria(value)
                }
              }}
            >
              {categorias.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cooperativa">Cooperativa</label>
            <select
              id="cooperativa"
              value={cooperativaId}
              onChange={(event) => setCooperativaId(event.target.value)}
            >
              <option value="Todas">Todas</option>
              {cooperativasMock.map((cooperativa) => (
                <option key={cooperativa.id} value={cooperativa.id}>
                  {cooperativa.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="productos-results">
          <p>
            {productosFiltrados.length}{' '}
            {productosFiltrados.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>

        {productosFiltrados.length > 0 ? (
          <div className="productos-grid">
            {productosFiltrados.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <p className="productos-empty">
            No encontramos productos con esos filtros.
          </p>
        )}
      </section>
    </div>
  )
}
