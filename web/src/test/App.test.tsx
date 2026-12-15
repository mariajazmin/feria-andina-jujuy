import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  it('muestra el titulo Feria Andina Jujuy', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /feria andina jujuy/i,
      }),
    ).toBeInTheDocument()
  })
})
