import { Minus, Plus } from 'lucide-react'
import type { Product } from '../domain/catalog.types'
import { getIconDefinition } from '../icons/iconRegistry'

interface ProductRowProps {
    product: Product
    onStep: (id: string, delta: number) => void
    onSetQuantity: (id: string, value: number) => void
    onEdit?: (product: Product) => void
}

export function ProductRow({
    product, 
    onStep,
    onSetQuantity,
    onEdit,
}: ProductRowProps) {
    const { Component: Icon } = getIconDefinition(product.icon)
    const isMissing = product.quantity > 0

    const handleInputChange = (raw: string) => {
        //Permite vaciar temporalmente minetras escriben en el celular
        if (raw.trim() === '') {
            onSetQuantity(product.id, 0)
            return
        }
        const parsed = Number(raw)
        if (!Number.isNaN(parsed)) {
            onSetQuantity(product.id, parsed)
        }
    }

    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                minHeight: 'var(--row-height)',
                padding: '10px 14px',
                backgroundColor: isMissing ? 'var(--bg-active-soft)' : 'var(--bg-surface)',
                borderBottom: '1px solid var(--border-subtle)',
            }}>
            <button
                type="button"
                onClick={() => onEdit?.(product)}
                disabled={!onEdit}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    flex: 1,
                    minWidth: 0,
                    border: 'none',
                    background: 'transparent',
                    padding: 0,
                    textAlign: 'left',                    
                }}>
                <span
                    style={{
                        width: 38,
                        height: 38,
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: isMissing ? 'var(--brand-primary)' : getIconDefinition(product.icon).badgeBg,
                        color: isMissing ? 'var(--brand-primary-ink)' : getIconDefinition(product.icon).color,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                    }}>
                    <Icon size={20} strokeWidth={1.9} />
                </span>

                <span style={{ minWidth: 0 }}>
                    <span
                        style={{
                            display: 'block',
                            fontWeight: isMissing ? 600: 500,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        }}>
                        {product.name}
                    </span>
                    {product.unit && (
                        <span
                            style={{
                                display: 'block',
                                fontSize: 'var(-text-xs)',
                                color: 'var(--text-secondary)',
                            }}>
                            {product.unit}
                        </span>
                    )}
                </span>
            </button>

            {/* Control derecho [-][input][+] */}
            <div 
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    flexShrink: 0,
                }}>
                <button
                    type="button"
                    onClick={() => onStep(product.id, -1)}
                    disabled={product.quantity === 0}
                    aria-label={`Restar ${product.name}`}
                    style={{
                        width: 36,
                        height: 36,
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        display: 'grid',
                        placeItems: 'center',
                        opacity: product.quantity === 0 ? 0.4 : 1,
                    }}>
                    <Minus size={16} />
                </button>

                <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={product.quantity}
                    onChange={(e) => handleInputChange(e.target.value)}
                    aria-label={`Cantidad de ${product.name}`}
                    style={{
                        width: 44,
                        height: 36,
                        textAlign: 'center',
                        borderRadius: 'var(--radius-sm)',
                        border: isMissing
                            ? '1.5px solid var(--brand-primary)'
                            : '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        fontWeight: 600,
                    }} />

                <button
                    type="button"
                    onClick={() => onStep(product.id, 1)}
                    aria-label={`Sumar ${product.name}`}
                    style={{
                        width: 36,
                        height: 36,
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        backgroundColor: 'var(--brand-primary)',
                        color: 'var(--brand-primary-ink)',
                        display: 'grid',
                        placeItems: 'center',
                    }} >
                    <Plus size={16} />
                </button>
            </div>
        </div>
    );
}