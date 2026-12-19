// clampQuantity, createProduct, selectMissingProducts

import type { CategoryId, CatalogPatch, Product } from "./catalog.types";

export function clampQuantity(value: number): number {
    if(!Number.isFinite(value)) return 0
    return Math.max(0, Math.floor(value))
}

export function createProduct(input: {
    id: string
    name: string
    categoryId: CategoryId
    icon: string
    unit?: string
    now?: number
}): Product {
    const cleanName = input.name.trim()
    if (!cleanName) {
        throw new Error("El nombre del producto es obligatorio.")
    }

    return {
        id: input.id,
        name: cleanName,
        categoryId: input.categoryId,
        icon: input.icon.trim() || "package",
        quantity: 0,
        unit: input.unit?.trim() || undefined,
        updateAt: input.now ?? Date.now()
    }
}

export function setProductQuantity(
    products: readonly Product[],
    productId: string,
    nextQuantity: number,
    now = Date.now()
): Product[] {
    const safeQty = clampQuantity(nextQuantity)
    return products.map((item) =>
        item.id === productId
            ? { ...item, quantity: safeQty, updateAt: now }
            : item
    )
}

export function stepProductQuantity(
    products: readonly Product[],
    productId: string,
    delta: number,
    now = Date.now()
): Product[] {
    const target = products.find((item) => item.id === productId)
    if (!target) return [...products]
    return setProductQuantity(products, productId, target.quantity + delta, now)
}

export function patchProduct(
    products: readonly Product[],
    productId: string,
    patch: CatalogPatch,
    now = Date.now()
): Product[] {
    return products.map((item) => {
        if (item.id !== productId) return item
        const nextName = patch.name !== undefined ? patch.name.trim() : item.name
        return {
            ...item,
            name: nextName || item.name,
            categoryId: patch.categoryId ?? item.categoryId,
            icon: patch.icon?.trim() || item.icon,
            unit: patch.unit !== undefined ? (patch.unit.trim() || undefined) : item.unit,
            updateAt: now
        }
    })
}

export function selectMissingProducts(products: readonly Product[]): Product[] {
    return products.filter((item) => item.quantity > 0)
}

/*
    readonly Product[]: te protege de hacer products.push(...) o mutaciones accidentales dentro de las funciones.

    stepProductQuantity delega a setProductQuantity: evitas duplicar el clampQuantity y el updatedAt; tanto los botones +/- como el input numérico pasan por la misma regla.

    patchProduct con unit: undefined: si borras la unidad al editar, se limpia en vez de dejar "" guardada.
*/