// Este código garantiza que, al recargar o abrir sin internet, el catálogo y las cantidades sigan ahí.

import type { CatalogRepository, CatalogSnapshot } from "./storage.port";

const STORAGE_KEY = 'lista_nfc_catalog_v1'

export class LocalStorageCatalogRepository implements CatalogRepository {
    async load(): Promise<CatalogSnapshot | null> {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY)
            if (!raw) return null

            const parsed = JSON.parse(raw) as Partial<CatalogSnapshot>
            if (!Array.isArray(parsed.categories) || !Array.isArray(parsed.products)) {
                return null
            }

            return {
                categories: parsed.categories,
                products: parsed.products,
                savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : 0,
            }
        } catch {
            // Si el JSON se corrompe o el almacenamiento está bloqueado, no tumba la app completa
            return null
        }
    }

    async save(snapshot: CatalogSnapshot): Promise<void> {
        const payload: CatalogSnapshot = {
            categories: snapshot.categories,
            products: snapshot.products,
            savedAt: Date.now(),
        }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    }

    async clear(): Promise<void> {
        window.localStorage.removeItem(STORAGE_KEY)
    }
}

/*
    Versión en la clave (_v1): si se llegara a cambiar el esquema de Product, puedes migrar desde _v1 a _v2 sin romper datos previos.

    try/catch defensivo en load(): en móviles, si el JSON queda a medias o el navegador restringe storage, devuelve null en vez de dejar la pantalla en blanco.

    localStorage suele rondar los 5 MB (sobrado para cientos de productos). Cuando se requiera guardar respaldos más grandes o colas de sincronización más finas para AWS, solo creas IndexedDbCatalogRepository implementando CatalogRepository.
*/