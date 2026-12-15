import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/')
  })

  it('muestra el titulo Feria Andina Jujuy', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /feria andina jujuy/i,
      }),
    ).toBeInTheDocument()
  })

  it('muestra el detalle de una cooperativa', () => {
    window.history.pushState({}, '', '/cooperativas/cauqueva')
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Cauqueva',
      }),
    ).toBeInTheDocument()
  })

  it('filtra productos por categoria', () => {
    window.history.pushState({}, '', '/productos')
    render(<App />)

    fireEvent.change(screen.getByLabelText(/categoría/i), {
      target: { value: 'Cerámica' },
    })

    expect(screen.getByText('Cerámica de Humahuaca')).toBeInTheDocument()
    expect(screen.queryByText('Poncho de llama')).not.toBeInTheDocument()
  })

  it('muestra las paginas de ingreso y registro', () => {
    window.history.pushState({}, '', '/login')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Ingresar' }),
    ).toBeInTheDocument()

    window.history.pushState({}, '', '/register')
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Crear cuenta' }),
    ).toBeInTheDocument()
  })
})
