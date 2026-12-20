import type { Category, Product } from '../domain/catalog.types'

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'refrigerated', name: 'Refrigerados', order: 1 },
  { id: 'produce', name: 'Frutas y verduras', order: 2 },
  { id: 'pantry', name: 'Despensa', order: 3 },
  { id: 'home', name: 'Hogar', order: 4 },
  { id: 'cleaning', name: 'Limpieza', order: 5 },
]

export const DEFAULT_PRODUCTS: Product[] = [

]