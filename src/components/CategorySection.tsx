import { useState } from "react"
import { ChevronDown, Layers } from "lucide-react"
import type { Category, Product } from "../domain/catalog.types";
import { ProductRow } from "./ProductRow";

interface CategorySectionProps {
    category: Category
    products: readonly Product[]
    defaultCollapsed?: boolean
    onStep: (id: string, delta: number) => void
    onSetQuantity: (id: string, value: number) => void
    onEditProduct?: (product: Product) => void
}

export function CategorySection({
    category,
    products,
    defaultCollapsed = false,
    onStep,
    onSetQuantity,
    onEditProduct,
}: CategorySectionProps) {
    const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)

    const missingInCategory = products.filter((p) => p.quantity > 0).length

    return (
        <section style={{ marginTop: 14, marginInline: 12 }}>

            {/* Encabezado colapsable estilo referencia */}
            <button
                type="button"
                onClick={() => setIsCollapsed((prev) => !prev)}
                aria-expanded={!isCollapsed}
                style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-lg)',
                    border: 'none',
                    backgroundColor: 'var(--brand-primary)',
                    color: 'var(--brand-primary-ink)',
                    boxShadow: 'var(--shadow-card)',
                    textAlign: 'left'
                }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <span style={{
                        width: 46,
                        height: 46,
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-app)',
                        color: 'var(--brand-accent)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0
                    }}>
                        <Layers size={22} />
                    </span>

                    <span style={{ minWidth: 0 }}>
                        <span style={{ display: 'block', fontWeight: 700, fontSize: 'var(--text-base)' }}>
                            {category.name}
                        </span>
                        <span style={{ display: 'block', fontSize: 'var(--text-xs)', color: 'rgba(255, 255, 255, 0.78)' }}>
                            {products.length} {products.length === 1 ? 'producto' : 'productos'}
                            {missingInCategory > 0 ? ` - ${missingInCategory} faltan` : ""}
                        </span>
                    </span>
                </span>

                <ChevronDown size={20} style={{ flexShrink: 0, transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)', transition: 'transform 160ms ease' }} />
            </button>

            {/* Contenido plegable */}
            {!isCollapsed && (
                <div
                    style={{
                        marginTop: 8,
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        boxShadow: 'var(--shadow-card)',
                    }}>
                    {products.length === 0 ? (
                       <p style={{
                            margin: 0,
                            padding: '14px 16px',
                            fontSize: 'var(--text-sm)',
                            color: 'var(--text-secondary)'
                       }}>
                            Sin productos todavía en esta categoría.
                       </p>
                    ) : (
                        products.map((product) => (
                            <ProductRow
                                key={product.id}
                                product={product}
                                onStep={onStep}
                                onSetQuantity={onSetQuantity}
                                onEdit={onEditProduct}
                            />
                        ))
                    )}
                </div>
            )}
        </section>
    );
}