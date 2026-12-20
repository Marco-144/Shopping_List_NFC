import { useMemo } from "react"
import type { Category, Product } from "../domain/catalog.types"
import { CategorySection } from "../components/CategorySection"

interface CatalogViewProps {
    categories: readonly Category[]
    products: readonly Product[]
    searchQuery: string
    onStep: (id: string, delta: number) => void
    onSetQuantity: (id: string, value: number) => void
    onEditProduct: (product: Product) => void
}

function normalize(value: string): string {
    return value
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .trim()
}

export function CatalogView ({
    categories,
    products,
    searchQuery,
    onStep,
    onSetQuantity,
    onEditProduct
}: CatalogViewProps) {
    const filteredProducts = useMemo(() => {
        const q = normalize(searchQuery)
        if (!q) return products
        return products.filter(
            (item) => normalize(item.name).includes(q) || normalize(item.unit ?? '').includes(q)
        )
    }, [products, searchQuery])

    const productsByCategory = useMemo(() => {
        const map = new Map<string, Product[]>()
        for (const product of filteredProducts) {
            const bucket = map.get(product.categoryId) ?? []
            bucket.push(product)
            map.set(product.categoryId, bucket)
        }
        return map
    }, [filteredProducts])

/*     if (filteredProducts.length === 0) {
        return (
            <div style={{
                padding: '40px 20px',
                textAlign: 'center',
                color: 'var(--text-secondary)'
            }}>
                <p style={{ margin: 0, fontWeight: 600 }}>
                    No hay productos que coincidan.
                </p>

                <p style={{ margin: '6px 0 0', fontSize: 'var(--text-sm)' }}>
                    Usa el botón <strong>+</strong> arriba a la izquierda para agregarlo al catálogo.
                </p>
            </div>
        )
    } */

    return (
        <div style={{ paddingBottom: 24 }}>
            {categories.map((category) => (
                <CategorySection
                    key={category.id}
                    category={category}
                    products={productsByCategory.get(category.id) ?? []}
                    onStep={onStep}
                    onSetQuantity={onSetQuantity}
                    onEditProduct={onEditProduct}
                />
            ))}
        </div>
    );
}