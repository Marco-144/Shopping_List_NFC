// Contratos: Category, Product, CatalogPatch

export type CategoryId = string

export interface Category {
    id: CategoryId
    name: string
    order: number
}

export interface Product {
    id: string
    name: string
    categoryId: CategoryId
    icon: string
    quantity: number
    unit?: string
    updateAt: number
}

export interface CatalogPatch {
    name?: string
    categoryId?: CategoryId
    icon?: string
    unit?: string
}