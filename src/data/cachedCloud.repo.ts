import type { CatalogRepository, CatalogSnapshot } from './storage.port'
import { LocalStorageCatalogRepository } from './localStorage.repo'
import { FirestoreCatalogRepository } from './firestore.repo'

export class CachedCloudCatalogRepository implements CatalogRepository {
  private readonly local: LocalStorageCatalogRepository
  private readonly cloud: FirestoreCatalogRepository

  constructor(
    householdId = import.meta.env.VITE_HOUSEHOLD_ID || 'default-household'
  ) {
    this.local = new LocalStorageCatalogRepository()
    this.cloud = new FirestoreCatalogRepository(householdId)
  }

  async load(): Promise<CatalogSnapshot | null> {
    const localSnap = await this.local.load()

    // Sin conexión: devuelve la caché local de inmediato
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return localSnap
    }

    try {
      const cloudSnap = await this.cloud.load()
      if (!cloudSnap) return localSnap

      // Si la nube es más reciente (o no había caché local), actualiza caché
      if (!localSnap || cloudSnap.savedAt >= localSnap.savedAt) {
        await this.local.save(cloudSnap)
        return cloudSnap
      }

      // Si local es más nuevo (ej. cambios hechos offline), empuja a la nube
      void this.cloud.save(localSnap).catch(() => {})
      return localSnap
    } catch {
      // Si Firestore falla o hay red inestable, no tumba la apertura offline
      return localSnap
    }
  }

  async save(snapshot: CatalogSnapshot): Promise<void> {
    // 1. Siempre local primero (garantía offline)
    await this.local.save(snapshot)

    // 2. Nube en segundo plano si hay red
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return
    }

    await this.cloud.save(snapshot)
  }

  async clear(): Promise<void> {
    await this.local.clear()
    await this.cloud.clear()
  }

  async saveLocalOnly(snapshot: CatalogSnapshot): Promise<void> {
    await this.local.save(snapshot)
  }

  subscribe(onChange: (snapshot: CatalogSnapshot) => void): () => void {
    return this.cloud.subscribe((remoteSnap) => {
      void this.local.save(remoteSnap)
      onChange(remoteSnap)
    })
  }
}