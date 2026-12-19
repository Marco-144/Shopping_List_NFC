import type { Category, Product } from "../domain/catalog.types";
import { ProductRow } from "./ProductRow";

interface CateforySectionProps {
    category: Category
    products: readonly Product[]
    onStep: (id: string, delta: number) => void
    onSetQuantity: (id: string, value: number) => void
    onEditProduct?: (product: Product) => void
}

export function CategorySection({
    category,
    products,
    onStep,
    onSetQuantity,
    onEditProduct,
}: CateforySectionProps) {
    if (products.length === 0) return null

    return (
        <section style={{ marginTop: 18 }}>
            <h2
                style={{
                    margin: '0 0 8px',
                    paddingInline: 16,
                    fontSize: 'var(--text-sm)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--text-secondary)',
                }}>
                {category.name}
            </h2>

            <div
                style={{
                    marginInline: 12,
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                }}>
                {products.map((product) => (
                    <ProductRow
                        key={product.id}
                        product={product}
                        onStep={onStep}
                        onSetQuantity={onSetQuantity}
                        onEdit={onEditProduct}
                    />
                ))}
            </div>
        </section>
    );
}