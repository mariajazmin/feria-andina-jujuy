import { CooperativaCard } from '../../../shared/components/CooperativaCard'
import { cooperativasMock } from '../services/cooperativas.mock'

export function Cooperativas() {
  return (
    <div className="cooperativas-page">
      <section className="cooperativas-intro">
        <p className="eyebrow">Trabajo comunitario en toda la provincia</p>
        <h1>Cooperativas de Jujuy</h1>
        <p>
          Conocé las organizaciones que producen y preservan la cultura,
          los sabores y los saberes andinos.
        </p>
      </section>

      <section className="cooperativas-list">
        <div className="section-heading">
          <p className="eyebrow">Nuestras cooperativas</p>
          <h2>Tradición, comunidad y identidad</h2>
        </div>

        <div className="cooperativas-grid">
          {cooperativasMock.map((cooperativa) => (
            <CooperativaCard
              key={cooperativa.id}
              cooperativa={cooperativa}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
