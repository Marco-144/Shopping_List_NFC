import { CheckCircle2, RotateCcw } from "lucide-react"
import type { Category, Product } from "../domain/catalog.types"
import { getIconDefinition } from "../icons/iconRegistry"

interface MissingViewProps {
    categories: readonly Category[]
    missingProducts: readonly Product[]
    onSetQuantity: (id: string, value: number) => void
    onStep: (id: string, delta: number) => void
    onClearAll: () => void
}

export function MissingView ({
    categories,
    missingProducts,
    onSetQuantity,
    onStep,
    onClearAll,
}: MissingViewProps) {
    const categoryName = new Map(categories.map((c) => [c.id, c.name]))

    if (missingProducts.length === 0) {
        return (
            <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={40} color="var(--brand-primary)" style={{ marginBottom: 10 }} />

                <p style={{ margin: 0, fontWeight: 700, color: "var(--text-primary)" }}>
                    Todo cubierto por hoy
                </p>

                <p style={{ margin: '6px 0 0', fontSize: 'var(--text-sm)' }}>
                    Sube cantidades en el catálogo para armar la lista de la despensa.
                </p>
            </div>
        );
    }

    return (
        <div style={{ padding: '16px 12px 28px' }}>
            <div 
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingInline: 4,
                    marginBottom: 12,
                }}>
                <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--brand-primary)' }}>
                    {missingProducts.length} {missingProducts.length === 1 ? 'producto' : 'productos'} por comprar
                </span>

                <button
                    type="button"
                    onClick={onClearAll}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                        fontSize: 'var(--text-xs)',
                        fontWeight: 600,
                    }}>
                    <RotateCcw size={14} />
                    Reiniciar lista
                </button>
            </div>

            <div
                style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--bg-surface)',
                    boxShadow: 'var(--shadow-card)',
                }}>
                {missingProducts.map((item) => {
                    const { Component: Icon } = getIconDefinition(item.icon)
                    return (
                        <div
                            key={item.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 12,
                                padding: '12px 14px',
                                borderBottom: '1px solid var(--border-subtle)',
                            }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                                <span style={{
                                    width: 38,
                                    height: 38,
                                    borderRadius: 'var(--radius-sm)',
                                    backgroundColor: 'var(--bg-active-soft)',
                                    color: 'var(--brand-primary)',
                                    display: 'grid',
                                    placeItems: 'center',
                                    flexShrink: 0
                                }}>
                                    <Icon size={20} />
                                </span>

                                <div style={{ minWidth: 0 }}>
                                    <div style={{ fontWeight: 600 }}>{item.name}</div>

                                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                                        {categoryName.get(item.categoryId) ?? 'General'}
                                        {item.unit ? ` - ${item.unit}` : ''}
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                                <span style={{
                                    minWidth: 34,
                                    textAlign: 'center',
                                    fontWeight: 700,
                                    color: 'var(--brand-accent)'
                                }}>
                                    x{item.quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => onSetQuantity(item.id, 0)}
                                    style={{
                                        padding: '8px 12px',
                                        borderRadius: 'var(--radius-sm)',
                                        border: 'none',
                                        backgroundColor: 'var(--brand-primary)',
                                        color: 'var(--brand-primary-ink)',
                                        fontSize: 'var(--text-xs)',
                                        fontWeight: 700
                                    }}>
                                    Listo
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onStep(item.id, -1)}
                                    aria-label={`Restar uno a ${item.name}`}
                                    style={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--border-subtle)',
                                        background: 'trasnparent',
                                        fontWeight: 700,
                                    }}>
                                    -1
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}