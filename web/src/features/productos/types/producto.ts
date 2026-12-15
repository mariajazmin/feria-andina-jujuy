export type CategoriaProducto =
  | 'Tejidos'
  | 'Cerámica'
  | 'Alimentos'
  | 'Hierbas'

export interface Producto {
  id: string
  nombre: string
  precio: number
  cooperativaId: string
  categoria: CategoriaProducto
  imagen: string
}
