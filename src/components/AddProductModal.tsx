import { useEffect, useMemo, useState } from "react"
import { Search, Trash2, X } from "lucide-react"
import type { Category, CategoryId, CatalogPatch, Product } from "../domain/catalog.types"
import { DEFAULT_ICON_ID, getIconDefinition, searchIcons } from "../icons/iconRegistry"

interface AddProductModalProps {
    isOpen: boolean
    categories: readonly Category[]
    editingProduct?: Product | null
    onClose: () => void
    onCreate: (input: {
        name: string
        categoryId: CategoryId
        icon: string
        unit?: string
    }) => { ok: boolean, error?: string }
    onUpdate: (productId: string, patch: CatalogPatch) => void
    onDelete: (productId: string) => void
}

export function AddProductModal ({
    isOpen,
    categories,
    editingProduct,
    onClose,
    onCreate,
    onUpdate,
    onDelete,
}: AddProductModalProps) {
    const [name, setName] = useState('')
    const [unit, setUnit] = useState('')
    const [categoryId, setCategoryId] = useState<CategoryId>('')
    const [selectedIcon, setSelectedIcon] = useState<string>(DEFAULT_ICON_ID)
    const [iconQuery, setIconQuery] = useState('')
    const [formError, setFormError] = useState<string | null>(null)

    // Sincroniza el formulario cada vez que se abre el modal en modo alta o edición
    useEffect(() => {
        if (!isOpen) return

        setFormError(null)
        setIconQuery('')

        if (editingProduct) {
            setName(editingProduct.name)
            setUnit(editingProduct.unit ?? '')
            setCategoryId(editingProduct.categoryId)
            setSelectedIcon(editingProduct.icon)
        } else {
            setName('')
            setUnit('')
            setCategoryId(categories[0]?.id ?? '')
            setSelectedIcon(DEFAULT_ICON_ID)
        }
    }, [isOpen, editingProduct, categories])

    const filteredIcons = useMemo(() => searchIcons(iconQuery), [iconQuery])
    const previewIcon = getIconDefinition(selectedIcon)
    const PreviewComponent = previewIcon.Component

    if (!isOpen) return null

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const cleanName = name.trim()
        if (!cleanName) {
            setFormError('Escribe el nombre del producto.')
            return
        }
        if (!categoryId) {
            setFormError('Selecciona una categoría.')
            return
        }

        if (editingProduct) {
            onUpdate(editingProduct.id, {
                name: cleanName,
                categoryId,
                icon: selectedIcon,
                unit: unit.trim() || undefined,
            })
            onClose()
            return
        }

        const result = onCreate({
            name: cleanName,
            categoryId,
            icon: selectedIcon,
            unit: unit.trim() || undefined,
        })

        if (!result.ok) {
            setFormError(result.error ?? 'No se pudo guardar el producto.')
            return
        }

        onClose()
    }

    const handleDelete = () => {
        if (!editingProduct) return
        onDelete(editingProduct.id)
        onClose()
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={editingProduct ? 'Editar producto' : 'Agregar producto'}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 50,
                width: '100vw',
                maxWidth: '100%',
                boxSizing: 'border-box',
                backgroundColor: 'rgba(15, 23, 42, 0.45)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingInline: 8,
            }}
            onClick={onClose}>
            <div
                style={{
                    width: 'min(540px, 100%)',
                    maxHeight: '90dvh',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    boxSizing: 'border-box',
                    backgroundColor: 'var(--bg-surface, #fff)',
                    borderTopLeftRadius: 'var(--radius-lg)',
                    borderTopRightRadius: 'var(--radius-lg)',
                    padding: 18,
                    paddingBottom: 'calc(20px + var(--safe-bottom, 0px))',
                    boxShadow: 'var(--shadow-floating)',
                }}
                onClick={(e) => e.stopPropagation()}>

                {/* Cabecera */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        marginBottom: 14,
                        minWidth: 0,
                    }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                        <span
                            style={{
                                width: 38,
                                height: 38,
                                flexShrink: 0,
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: 'var(--bg-active-soft)',
                                color: 'var(--brand-primary)',
                                display: 'grid',
                                placeItems: 'center',
                            }}>
                            <PreviewComponent size={20} />
                        </span>
                        <h2
                            style={{
                                margin: 0,
                                fontSize: 'var(--text-lg)',
                                fontWeight: 700,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}>
                            {editingProduct ? 'Editar producto' : 'Nuevo producto'}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar"
                        style={{
                            width: 36,
                            height: 36,
                            flexShrink: 0,
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid var(--border-subtle)',
                            background: 'transparent',
                            display: 'grid',
                            placeItems: 'center',
                        }}>
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14, minWidth: 0 }}>
                    {/* Nombre */}
                    <label style={{ display: 'grid', gap: 6, minWidth: 0 }}>
                        <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Nombre</span>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej. Leche deslactosada"
                            style={{
                                width: '100%',
                                minWidth: 0,
                                boxSizing: 'border-box',
                                height: 44,
                                paddingInline: 12,
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-subtle)',
                                backgroundColor: 'var(--bg-app)',
                            }}
                        />
                    </label>

                    {/* Categoría + Unidad */}
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr)',
                            gap: 10,
                            minWidth: 0,
                        }}>
                        <label style={{ display: 'grid', gap: 6, minWidth: 0 }}>
                            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Categoría</span>
                            <select
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                                style={{
                                    width: '100%',
                                    minWidth: 0,
                                    boxSizing: 'border-box',
                                    height: 44,
                                    paddingInline: 10,
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--border-subtle)',
                                    backgroundColor: 'var(--bg-app)',
                                }}>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label style={{ display: 'grid', gap: 6, minWidth: 0 }}>
                            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Unidad (opcional)</span>
                            <input
                                type="text"
                                value={unit}
                                onChange={(e) => setUnit(e.target.value)}
                                placeholder="lt, kg, pz"
                                style={{
                                    width: '100%',
                                    minWidth: 0,
                                    boxSizing: 'border-box',
                                    height: 44,
                                    paddingInline: 12,
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--border-subtle)',
                                    backgroundColor: 'var(--bg-app)',
                                }}
                            />
                        </label>
                    </div>

                    {/* Buscador y pool de iconos */}
                    <div style={{ display: 'grid', gap: 8, minWidth: 0 }}>
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: 8,
                                minWidth: 0,
                            }}>
                            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Icono</span>
                            <span
                                style={{
                                    fontSize: 'var(--text-xs)',
                                    color: 'var(--text-secondary)',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                }}>
                                {previewIcon.label}
                            </span>
                        </div>

                        <label
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                height: 40,
                                width: '100%',
                                minWidth: 0,
                                boxSizing: 'border-box',
                                paddingInline: 10,
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: 'var(--bg-muted)',
                            }}>
                            <Search size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                            <input
                                type="search"
                                value={iconQuery}
                                onChange={(e) => setIconQuery(e.target.value)}
                                placeholder="Buscar icono (leche, pan, jabón...)"
                                style={{
                                    flex: 1,
                                    width: '100%',
                                    minWidth: 0,
                                    boxSizing: 'border-box',
                                    border: 'none',
                                    background: 'transparent',
                                    outline: 'none',
                                    fontSize: 'var(--text-sm)',
                                }}
                            />
                        </label>

                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                                gap: 6,
                                width: '100%',
                                maxHeight: 196,
                                overflowY: 'auto',
                                overflowX: 'hidden',
                                boxSizing: 'border-box',
                                padding: 8,
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--border-subtle)',
                                backgroundColor: 'var(--bg-app)',
                            }}>
                            {filteredIcons.map((item) => {
                                const IconComp = item.Component
                                const active = item.id === selectedIcon

                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setSelectedIcon(item.id)}
                                        title={item.label}
                                        aria-label={item.label}
                                        style={{
                                            width: '100%',
                                            minWidth: 0,
                                            boxSizing: 'border-box',
                                            height: 44,
                                            borderRadius: 'var(--radius-sm)',
                                            border: active
                                                ? '2px solid var(--brand-primary)'
                                                : '1px solid var(--border-subtle)',
                                            backgroundColor: active ? 'var(--bg-active-soft)' : 'var(--bg-surface)',
                                            color: active ? 'var(--brand-primary)' : 'var(--text-secondary)',
                                            display: 'grid',
                                            placeItems: 'center',
                                        }}>
                                        <IconComp size={20} />
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {formError && (
                        <p style={{ margin: 0, color: 'var(--danger)', fontSize: 'var(--text-sm)' }}>
                            {formError}
                        </p>
                    )}

                    {/* Acciones */}
                    <div style={{ display: 'flex', gap: 10, marginTop: 4, minWidth: 0 }}>
                        {editingProduct && (
                            <button
                                type="button"
                                onClick={handleDelete}
                                aria-label="Eliminar producto"
                                style={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid var(--danger)',
                                    backgroundColor: 'transparent',
                                    color: 'var(--danger)',
                                    display: 'grid',
                                    placeItems: 'center',
                                    flexShrink: 0,
                                }}>
                                <Trash2 size={19} />
                            </button>
                        )}

                        <button
                            type="submit"
                            style={{
                                flex: 1,
                                minWidth: 0,
                                height: 48,
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                backgroundColor: 'var(--brand-primary)',
                                color: 'var(--brand-primary-ink)',
                                fontWeight: 700,
                            }}>
                            {editingProduct ? 'Guardar cambios' : 'Agregar al catálogo'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}