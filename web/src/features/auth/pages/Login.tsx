import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout } from './AuthLayout'

export function Login() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <AuthLayout
      eyebrow="Tu espacio de la feria"
      title="Ingresar"
      description="Ingresá para continuar explorando Feria Andina."
      footer={
        <p>
          ¿Todavía no tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-email">Correo electrónico</label>
          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="nombre@correo.com"
            required
          />
        </div>

        <div>
          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            name="password"
            type="password"
            placeholder="Tu contraseña"
            required
          />
        </div>

        <button type="submit">Ingresar</button>
      </form>
    </AuthLayout>
  )
}
