import type { ReactNode } from 'react'
import './login-register.css'

interface AuthLayoutProps {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
}

export function AuthLayout({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-card-pattern" aria-hidden="true" />
        <div className="auth-card-content">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
          <div className="auth-footer">{footer}</div>
        </div>
      </div>
    </section>
  )
}
