import { describe, expect, it } from 'vitest'
import { calcularTotal } from './calcularTotal'

describe('calcularTotal', () => {
  it('devuelve cero para un carrito vacío', () => {
    expect(calcularTotal([])).toBe(0)
  })

  it('calcula el total de un producto con descuento', () => {
    const items = [{ precio: 100, cantidad: 2, descuento: 0.25 }]

    expect(calcularTotal(items)).toBe(150)
  })

  it('lanza un error si la cantidad es negativa', () => {
    const items = [{ precio: 100, cantidad: -1 }]

    expect(() => calcularTotal(items)).toThrowError(
      new Error('Cantidad inválida'),
    )
  })
})
