import type { Cooperativa } from '../types/cooperativa'

export const cooperativasMock: Cooperativa[] = [
  {
    id: 'cauqueva',
    nombre: 'Cauqueva',
    localidad: 'Tilcara',
    descripcion:
      'Cooperativa dedicada al tejido artesanal con lana de llama y diseños de la Quebrada.',
    productoIds: ['poncho-cauqueva', 'cinturon-aguayo'],
  },
  {
    id: 'perla-de-los-andes',
    nombre: 'Perla de los Andes',
    localidad: 'Humahuaca',
    descripcion:
      'Artesanas y artesanos que elaboran cerámica pintada inspirada en la cultura andina.',
    productoIds: ['ceramica-humahuaca', 'vasija-pintada'],
  },
  {
    id: 'condor',
    nombre: 'Cóndor',
    localidad: 'Purmamarca',
    descripcion:
      'Cooperativa de productores que transforma alimentos tradicionales de la región.',
    productoIds: ['quinoa-tostada', 'dulce-cayote'],
  },
  {
    id: 'warmicoop',
    nombre: 'WarmiCoop',
    localidad: 'Maimará',
    descripcion:
      'Cooperativa de mujeres que crean prendas y accesorios tejidos a mano.',
    productoIds: ['manta-tejida', 'chalina-lana'],
  },
  {
    id: 'ruta-del-tejido',
    nombre: 'Ruta del Tejido',
    localidad: 'Rinconada',
    descripcion:
      'Productores locales que preservan técnicas de tejido y ornamentos ancestrales.',
    productoIds: ['tela-aguayo', 'collar-artesanal'],
  },
  {
    id: 'ajayu',
    nombre: 'Ajayu',
    localidad: 'Ledesma',
    descripcion:
      'Cooperativa que ofrece hierbas serranas y preparaciones naturales de Jujuy.',
    productoIds: ['hierbas-serranas', 'te-muna'],
  },
]
