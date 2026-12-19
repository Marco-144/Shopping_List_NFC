// Interfaz del repositorio (local hot, API/Amplify mañana)

import type { Category, Product } from "../domain/catalog.types"

export interface CatalogSnapshot {
    categories: Category[]
    products: Product[]
    savedAt: number
}

export interface CatalogRepository {
    load(): Promise<CatalogSnapshot | null>
    save(snapshot: CatalogSnapshot): Promise<void>
    clear(): Promise<void>
}

/*
    Promise en load/save/clear: aunque localStorage es síncrono, devolver promesas hace que el contrato sea idéntico al de IndexedDB o un cliente HTTP/Amplify. Así el hook de React no cambia cuando se escale.

    CatalogSnapshot: agrupa categorías y productos en una sola foto con savedAt. Facilita exportar/importar JSON y detectar qué versión es más reciente.
*/