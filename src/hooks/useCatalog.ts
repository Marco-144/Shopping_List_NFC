import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CatalogRepository, CatalogSnapshot } from '../data/storage.port'
import type { Category, CategoryId, CatalogPatch, Product } from '../domain/catalog.types'
import {
    createProduct,
    patchProduct,
    selectMissingProducts,
    setProductQuantity,
    stepProductQuantity
} from '../domain/catalog.rules'
interface UseCatalogOptions {
    repository: CatalogRepository
    initialCategories: Category[]
    initialProducts: Product[]
}

interface NewProductInput {
    name: string
    categoryId: CategoryId
    icon: string
    unit?: string
}

function createdId(prefix: string): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
    }
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

export function useCatalog({
    repository,
    initialCategories,
    initialProducts,
}: UseCatalogOptions) {
    const [categories, setCategories] = useState<Category[]>(initialCategories)
    const [products, setProducts] = useState<Product[]>(initialProducts)
    const [isLoading, setIsLoading] = useState(true)
    const [isDirty, setIsDirty] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const skipNextSaveRef = useRef(false)

    // Evita guardar encima del snapshot inicial antes de terminar load()
    const hasHydratedRef = useRef(false)

    // 1. Hidratación inical desde el repositorio (offline- first)
    useEffect(() => {
        let cancelled = false

        async function hydrate() {
            setIsLoading(true)
            setError(null)
            try {
                const snapshot = await repository.load()
                if (cancelled) return

                if (snapshot) {
                    setCategories(snapshot.categories)
                    setProducts(snapshot.products)
                }
            } catch {
                if (!cancelled) {
                    setError("No se pudo cargar la lista guardada en este dispositivo.")
                }
            } finally {
                if (!cancelled) {
                    hasHydratedRef.current = true
                    setIsLoading(false)
                }
            }
        }

        void hydrate()
        return () => {
            cancelled = true
        }
    }, [repository])

    // 2. Persistencia automática cada vez que cambian categorías o productos
    useEffect(() => {
        if (!hasHydratedRef.current) return

        if (skipNextSaveRef.current) {
            skipNextSaveRef.current = false
            return
        }

        let cancelled = false
        async function persist() {
            try {
                await repository.save({
                    categories,
                    products,
                    savedAt: Date.now(),
                })
                if (!cancelled) {
                    setError(null)
                    setIsDirty(false)
                }
            } catch {
                if (!cancelled) {
                    setIsDirty(true)
                    setError("Guardado local. Se sincronizará cuando haya conexión.")
                }
            }
        }

        void persist()
        return () => {
            cancelled = true
        }
    }, [categories, products, repository])


    const applyRemoteSnapshot = useCallback((snapshot: CatalogSnapshot) => {
        skipNextSaveRef.current = true
        setCategories(snapshot.categories)
        setProducts(snapshot.products)
        setIsDirty(false)
        setError(null)
    }, [])


    // --- Acciones CRUD de productos ---

    const addProduct = useCallback((input: NewProductInput) => {
        setError(null)
        try {
            const nextProduct = createProduct({
                id: createdId('prod'),
                name: input.name,
                categoryId: input.categoryId,
                icon: input.icon,
                unit: input.unit,
            })
            setProducts((prev) => [...prev, nextProduct])
            setIsDirty(true)
            return { ok: true as const, product: nextProduct }
        } catch (err) {
            const message = err instanceof Error ? err.message : "No se pudo crear el producto."
            setError(message)
            return { ok: false as const, error: message }
        }
    }, [])
    
    const updateProduct = useCallback((productId: string, patch: CatalogPatch) => {
        setProducts((prev) => patchProduct(prev, productId, patch))
        setIsDirty(true)
    }, [])

    const removeProduct = useCallback((productId: string) => {
        setProducts((prev) => prev.filter((item) => item.id !== productId))
        setIsDirty(true)
    }, [])




    // --- Cantidades (para [-], [input], [+] y marcar comprado) ---

    const setQuantity = useCallback((productId: string, quatity: number) => {
        setProducts((prev) => setProductQuantity(prev, productId, quatity))
        setIsDirty(true)
    }, [])

    const stepQuantity = useCallback((productId: string, delta: number) => {
        setProducts((prev) => stepProductQuantity(prev, productId, delta))
        setIsDirty(true)
    }, [])

    const clearMissingQuantities = useCallback(() => {
        setProducts((prev) => 
            prev.map((item) =>
                item.quantity > 0 ? { ...item, quantity: 0, updatedAt: Date.now() }: item
            )
        )
        setIsDirty(true)
    }, [])





    // --- Acciones básicas de categorías ---
    
    const addCategory = useCallback((name: string) => {
        const clean = name.trim()
        if (!clean) return

        setCategories((prev) => {
            const maxOrder = prev.reduce((acc, cat) => Math.max(acc, cat.order), 0)
            const next: Category = {
                id: createdId('cat'),
                name: clean,
                order: maxOrder + 1,
            }
            return [...prev, next]
        })
        setIsDirty(true)
    }, [])

    

    // --- Utilidades de sincronización (preparado para AWS Amplify) ---
    
    const markSynced = useCallback(() => {
        setIsDirty(false)
    }, [])

    // --- Derivados ---

    const sortedCategories = useMemo(
        () => [...categories].sort((a,b) => a.order - b.order),
        [categories]
    )

    const missingProducts = useMemo(() => selectMissingProducts(products), [products])


    return {
        categories: sortedCategories,
        products,
        missingProducts,
        missingCount: missingProducts.length,
        isLoading,
        isDirty,
        error,
        addProduct,
        updateProduct,
        removeProduct,
        setQuantity,
        stepQuantity,
        clearMissingQuantities,
        addCategory,
        markSynced,
        applyRemoteSnapshot,
    }
}

/*
    hasHydratedRef: sin este ref, al montar el componente el segundo useEffect guardaría initialProducts encima de lo que repository.load() acaba de leer en el primer useEffect (o en una condición de carrera). Es un bug clásico de hooks.

    Flag cancelled en ambos efectos: si el usuario desmonta la vista o cambia de repositorio rápido, evitas setear estado en un ciclo viejo.

    isDirty y markSynced(): Una bandera que ya deja mostrar un indicador sutil ("Cambios locales pendientes") y cuando se conectes AWS Amplify se podrá limpiar isDirty tras un save remoto exitoso.
    
    useMemo en sortedCategories y missingProducts: evita recalcular ordenamientos o filtros en cada render cuando solo cambie el texto de la barra de búsqueda o el tab activo.

    Reciclabilidad de createId: usa crypto.randomUUID() cuando existe (HTTPS/localhost moderno) y tiene un fallback seguro para entornos raros.
*/
