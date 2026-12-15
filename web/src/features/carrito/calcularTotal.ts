export interface ItemCarrito {
  precio: number
  cantidad: number
  descuento?: number
}

export function calcularTotal(items: readonly ItemCarrito[]): number {
  const total = items.reduce((subtotal, item) => {
    if (item.cantidad < 0) {
      throw new Error('Cantidad inválida')
    }

    const descuento = item.descuento ?? 0
    return subtotal + item.precio * item.cantidad * (1 - descuento)
  }, 0)

  return Math.round((total + Number.EPSILON) * 100) / 100
}
