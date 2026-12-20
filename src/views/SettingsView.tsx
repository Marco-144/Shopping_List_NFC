import { useState } from "react"
import { Download, FolderPlus, Wifi, WifiOff } from "lucide-react"
import type { Category, Product } from "../domain/catalog.types"

interface SettingsViewProps {
    categories: readonly Category[]
    products: readonly Product[]
    isOnline: boolean
    isDirty: boolean
    onAddCategory: (name: string) => void
}

export function SettingsView ({
    categories,
    products,
    isOnline,
    isDirty,
    onAddCategory,
}: SettingsViewProps) {
    const [newCatName, setNewCatName] = useState('')

    const handleAddCategory = (e: React.FormEvent) => {
        e.preventDefault()
        const clean = newCatName.trim()
        if (!clean) return
        onAddCategory(clean)
        setNewCatName('')
    }

    const handleExportJson = () => {
        const payload = {
            exportedAt: new Date().toISOString(),
            categories,
            products,
        }
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'appliaction/json' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'lista-nfc-respaldo.json'
        link.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div style={{ padding: 16, display: 'grid', gap: 16, paddingBottom: 32 }}>
            
            {/* Estado offline / sync */}
            <section style={{
                padding: 14,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
                display: 'flex',
                alignItems: 'center',
                gap: 12
            }}>
                {isOnline ? (
                    <Wifi size={20} color="var(--brand-primary)" />    
                ) : (
                    <WifiOff size={20} color="var(--brand-accent)" />
                )}

                <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                        {isOnline ? 'Conexión detectada' : 'Modo sin conexión (local activo)'}
                    </div>

                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                        {isDirty
                            ? 'Hay cambios locales guardados en este celular.'
                            : 'Todo guardado en almacenamiento local.'}
                    </div>
                </div>
            </section>

            {/* Nueva categoría */}
            <section style={{
                padding: 14,
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
                display: 'grid',
                gap: 10
            }}>
                <h2 style={{ margin: 0, fontSize: 'var(--text-base)' }}>
                    Nueva categoría
                </h2>

                <form onSubmit={handleAddCategory} style={{ display: 'flex', gap: 8 }}>
                    <input 
                        type="text"
                        value={newCatName}
                        onChange={(e) => setNewCatName(e.target.value)}
                        style={{
                            flex: 1,
                            minWidth: 0,
                            width: '100%',
                            height: 42,
                            paddingInline: 12,
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)',
                            backgroundColor: 'var(--bg-app)'
                        }}
                    />

                    <button
                        type="submit"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            paddingInline: 14,
                            height: 42,
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            backgroundColor: 'var(--brand-primary)',
                            color: 'var(--brand-primary-ink)',
                            fontWeight: 600
                        }}>
                        <FolderPlus size={16} />
                        Añadir
                    </button>
                </form>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                    {categories.map((cat) => (
                        <span 
                            key={cat.id}
                            style={{
                                padding: '5px 10px',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: 'var(--bg-muted)',
                                fontSize: 'var(--text-xs)',
                                color: 'var(--text-secondary)'
                            }}>
                            {cat.name}
                        </span>
                    ))}
                </div>
            </section>

            {/* Respaldo */}
            <button
                type="button"
                onClick={handleExportJson}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    height: 46,
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-surface)',
                    fontWeight: 600
                }}>
                <Download size={18} />
                Exportar respaldo JSON ({products.length} productos)
            </button>
        </div>
    );
}