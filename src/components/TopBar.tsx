import { Plus, Search } from 'lucide-react'

interface TopBarProps {
    title: string
    subtitle?: string
    searchQuery: string
    onSearchChance: (value: string) => void
    onOpenAddModal: () => void 
}

export function TopBar({
    title,
    subtitle,
    searchQuery,
    onSearchChance,
    onOpenAddModal,
}: TopBarProps) {
    return (
        <header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 20,
                backgroundColor: 'var(--bg-surface)',
                borderBottom: '1px solid var(--border-subtle)',
                paddingTop: 'calc(18px + var(--safe-top)',
                paddingInline: 16,
                paddingBottom: 12,
            }}>
            <div
                style={{
                    display: "flex",
                    alignItems: 'center',
                    alignContent: 'space-between',
                    gap: 70,
                    marginBottom: 20,
                }}>

                <div style={{ minWidth: 0 }}>
                    <h1 
                        style={{
                            margin: 0,
                            fontSize: '1.68rem',
                            fontFamily: 'cursive',
                            fontWeight: 700,
                            color: 'var(--brand-primary)',
                        }}>
                        {title}
                    </h1>
                    {subtitle && (
                        <p
                            style={{
                                margin: 0,
                                fontSize: 'var(--text-xs)',
                                color: 'var(--text-secondary)',
                            }}>
                            {subtitle}
                        </p>
                    )}
                </div>

                <button
                    type="button"
                    onClick={onOpenAddModal}
                    aria-label="Agregar producto"
                    style={{
                        width: 44,
                        height: 44,
                        borderRadius: 'var(--radius-md)',
                        border: 'none',
                        backgroundColor: 'var(--brand-accent)',
                        color: 'var(--brand-accent-ink)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                    }}>
                    <Plus size={22} strokeWidth={2.4} />
                </button>
            </div>

            <label
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    backgroundColor: 'var(--bg-muted)',
                    borderRadius: 'var(--radius-md)',
                    paddingInline: 12,
                    height: 44,
                }}>
                <Search size={18} color='var(--text-muted)' />
                <input 
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChance(e.target.value)}
                    aria-label="Buscar producto"
                    style={{
                        flex: 1,
                        border: 'none',
                        background: 'transparent',
                        outline: 'none',
                        fontSize: 'var(--text-base)',
                    }} />
                {/* {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChance("")}
                        aria-label="Limpiar búsqueda"
                        style={{
                            border: 'none',
                            background: 'transparent',
                            padding: 4,
                            display: 'grid',
                            placeItems: 'center',
                            color: 'var(--text-secondary)',
                        }}>
                        <X size={16} />
                    </button>
                )} */}
            </label>
        </header>
    );
}