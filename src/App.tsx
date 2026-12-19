import { useState } from "react"
import type { Product } from "./domain/catalog.types"
import { createProduct, selectMissingProducts, stepProductQuantity } from "./domain/catalog.rules"

const INITIAL_PRODUCTS: Product[] = [
    createProduct({
        id: 'prod-milk',
        name: "Leche entera",
        categoryId: "dairy",
        icon: "milk",
        unit: "lt",
        now: 1
    }),
]

export default function App() {
    const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)

    const handleStep = (id: string, delta: number) => {
        setProducts((prev) => stepProductQuantity(prev, id, delta))
    }

    const missingCount = selectMissingProducts(products).length

    return (
        <main style={{padding: 16, fontFamily: "system-ui, sans-serif" }}>
            <h1>Despensa</h1>
            <p>Faltantes: {missingCount}</p>

            {products.map((item) => (
                <div 
                    key={item.id}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 0",
                        borderBottom: "1px solid #e5e7eb",
                    }}
                >
                    <span>
                        {item.name} {item.unit ? `(${item.unit})` : ''}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button type="button" onClick={() => handleStep(item.id, -1)}>
                            -
                        </button>
                        <strong>{item.quantity}</strong>
                        <button type="button" onClick={() => handleStep(item.id, 1)}>
                            +
                        </button>
                    </div>
                </div>
            ))}
        </main>
    );
}