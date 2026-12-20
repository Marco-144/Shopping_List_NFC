import { doc, getDoc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore'
import type { CatalogRepository, CatalogSnapshot } from './storage.port'
import { auth, db, ensureAnonymousAuth } from './firebase.cliente'

export class FirestoreCatalogRepository implements CatalogRepository {
  private readonly householdId: string

  constructor(householdId = import.meta.env.VITE_HOUSEHOLD_ID || 'default-household') {
    this.householdId = householdId
  }

  private docRef() {
    return doc(db, 'households', this.householdId)
  }

  async load(): Promise<CatalogSnapshot | null> {
    await ensureAnonymousAuth()
    const snap = await getDoc(this.docRef())
    if (!snap.exists()) return null

    const data = snap.data() as Partial<CatalogSnapshot>
    if (!Array.isArray(data.categories) || !Array.isArray(data.products)) {
      return null
    }

    return {
      categories: data.categories,
      products: data.products,
      savedAt: typeof data.savedAt === 'number' ? data.savedAt : 0,
    }
  }

  async save(snapshot: CatalogSnapshot): Promise<void> {
    await ensureAnonymousAuth()
    await setDoc(
      this.docRef(),
      {
        categories: snapshot.categories,
        products: snapshot.products,
        savedAt: Date.now(),
        updatedBy: auth.currentUser?.uid ?? 'anonymous',
      },
      { merge: true }
    )
  }

  async clear(): Promise<void> {
    await ensureAnonymousAuth()
    await setDoc(this.docRef(), { categories: [], products: [], savedAt: Date.now() })
  }

  // Extra para tiempo real: escucha cambios hechos por otros celulares
  subscribe(onChange: (snapshot: CatalogSnapshot) => void): () => void {
    let unsub: Unsubscribe = () => {}
    let cancelled = false

    void ensureAnonymousAuth().then(() => {
      if (cancelled) return
      unsub = onSnapshot(this.docRef(), (snap) => {
        if (!snap.exists()) return
        const data = snap.data() as Partial<CatalogSnapshot>
        if (!Array.isArray(data.categories) || !Array.isArray(data.products)) return
        onChange({
          categories: data.categories,
          products: data.products,
          savedAt: typeof data.savedAt === 'number' ? data.savedAt : 0,
        })
      })
    })

    return () => {
      cancelled = true
      unsub()
    }
  }
}