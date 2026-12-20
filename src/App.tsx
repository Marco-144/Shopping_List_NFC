import { useState, useMemo, useEffect } from "react"
import { LocalStorageCatalogRepository } from "./data/localStorage.repo"
import type { Product } from "./domain/catalog.types"
import { useCatalog } from "./hooks/useCatalog"
import { TopBar } from "./components/TopBar"
import { BottomNav, type AppTab } from "./components/BottomNav"
import { AddProductModal } from "./components/AddProductModal"
import { CatalogView } from "./views/CatalogView"
import { MissingView } from "./views/MissingView"
import { SettingsView } from "./views/SettingsView"
import { DEFAULT_PRODUCTS, DEFAULT_CATEGORIES } from "./data/seed"
import { CachedCloudCatalogRepository } from "./data/cachedCloud.repo"

export default function App() {
    const repository = useMemo(() => new CachedCloudCatalogRepository(), [])

    const {
        categories,
        products,
        missingProducts,
        missingCount,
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
        applyRemoteSnapshot,
    } = useCatalog({
        repository,
        initialCategories: DEFAULT_CATEGORIES,
        initialProducts: DEFAULT_PRODUCTS
    })

    const [activeTab, setActiveTab] = useState<AppTab>('catalog')
    const [searchQuery, setSearchQuery] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)
    const [isOnline, setIsOnline] = useState(() => 
        typeof navigation !== 'undefined' ? navigator.onLine : true
    )

    useEffect(() => {
        const goOnline = () => setIsOnline(true)
        const goOffline = () => setIsOnline(false)

        repository.load().then((snap) => snap && applyRemoteSnapshot(snap))
        window.addEventListener('online', goOnline)
        window.addEventListener('offline', goOffline)

        return () => {
            window.removeEventListener('online', goOnline)
            window.removeEventListener('offline', goOffline)
        }
    }, [repository, applyRemoteSnapshot])

    useEffect(() => {
        if (!isOnline) return
        const unsubscribe = repository.subscribe((remoteSnap) => {
            applyRemoteSnapshot(remoteSnap)
        })
        return () => unsubscribe()
    }, [repository, isOnline, applyRemoteSnapshot])

    const openCreateModal = () => {
        setEditingProduct(null)
        setIsModalOpen(true)
    }

    const openEditModal = (product: Product) => {
        setEditingProduct(product)
        setIsModalOpen(true)
    }

    const subtitle = !isOnline
        ? 'Sin conexión - Guardado local'
        : activeTab === 'missing'
            ? ''
            : ''

    return (
        <div style={{
            minHeight: '100dvh',
            paddingBottom: 'calc(var(--nav-height) + var(--safe-bottom) + 12px)'
        }}>
            <TopBar
                title="Despensa Faltante"
                subtitle={subtitle}
                searchQuery={searchQuery}
                onSearchChance={setSearchQuery}
                onOpenAddModal={openCreateModal} />
            
            {error && (
                <div
                    role="alert"
                    style={{
                        margin: '12px 12px 0',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: '#fdecec',
                        color: 'var(--danger)',
                        fontSize: 'var(--text-sm)'
                    }}>
                    {error}
                </div>
            )}

            {isLoading ? (
                <p style={{ padding: 24, textAlign: 'center', color: 'var(--text-secondary)' }}>
                    Cargando lista...
                </p>    
            ) : activeTab === 'catalog' ? (
                <CatalogView
                    categories={categories}
                    products={products}
                    searchQuery={searchQuery}
                    onStep={stepQuantity}
                    onSetQuantity={setQuantity}
                    onEditProduct={openEditModal} />    
            ) : activeTab === 'missing' ? (
                <MissingView
                    categories={categories}
                    missingProducts={missingProducts}
                    onSetQuantity={setQuantity}
                    onStep={stepQuantity}
                    onClearAll={clearMissingQuantities} />
            ) : (
                <SettingsView
                    categories={categories}
                    products={products}
                    isOnline={isOnline}
                    isDirty={isDirty}
                    onAddCategory={addCategory} />
            )}

            <BottomNav
                activeTab={activeTab}
                missingCount={missingCount}
                onSelectTab={setActiveTab} />

            <AddProductModal
                isOpen={isModalOpen}
                categories={categories}
                editingProduct={editingProduct}
                onClose={() => setIsModalOpen(false)}
                onCreate={addProduct}
                onUpdate={updateProduct}
                onDelete={removeProduct} />
        </div> 
    );
}