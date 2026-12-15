import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from './AuthLayout'

export function Register() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <AuthLayout
      eyebrow="Sumate a la comunidad"
      title="Crear cuenta"
      description="Registrate como visitante o como cooperativa."
      footer={
        <p>
          ¿Ya tenés cuenta? <Link to="/login">Ingresar</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="register-name">Nombre</label>
          <input
            id="register-name"
            name="name"
            type="text"
            placeholder="Tu nombre"
            required
          />
        </div>

        <div>
          <label htmlFor="register-email">Correo electrónico</label>
          <input
            id="register-email"
            name="email"
            type="email"
            placeholder="nombre@correo.com"
            required
          />
        </div>

        <div>
          <label htmlFor="register-password">Contraseña</label>
          <input
            id="register-password"
            name="password"
            type="password"
            placeholder="Crea una contraseña"
            required
          />
        </div>

        <div>
          <label htmlFor="register-role">Tipo de cuenta</label>
          <select id="register-role" name="role" defaultValue="visitante">
            <option value="visitante">Visitante</option>
            <option value="cooperativa">Cooperativa</option>
          </select>
        </div>

        <button type="submit">Crear cuenta</button>
      </form>
    </AuthLayout>
  )
}
