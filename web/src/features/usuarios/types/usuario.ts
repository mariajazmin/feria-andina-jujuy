export type RolUsuario = 'visitante' | 'cooperativa' | 'admin'

export interface Usuario {
  id: string
  nombre: string
  email: string
  rol: RolUsuario
  cooperativaId?: string
}
