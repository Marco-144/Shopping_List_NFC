import { BadgeExclamationPoint, ClipboardList, Layers, Settings } from "lucide-react";

export type AppTab = 'catalog' | 'missing' | 'settings'

interface BottomNavProps {
    activeTab: AppTab
    missingCount: number
    onSelectTab: (tab: AppTab) => void
}

export function BottomNav({
    activeTab, 
    missingCount,
    onSelectTab,
}: BottomNavProps) {
    const items: { id: AppTab; label: string; icon: typeof Layers; badge?: number }[] = [
        { id: 'catalog', label: 'Catálogo', icon: Layers },
        { id: 'missing', label: 'Faltantes', icon: ClipboardList, badge: missingCount },
        { id: 'settings', label: 'Ajustes', icon: Settings },
    ]

    return (
        <nav 
            aria-label="Navegación principal"
            style={{
                position: 'fixed',
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 30,
                backgroundColor: 'var(--bg-surface)',
                borderTop: '1px solid var(--border-subtle)',
                paddingBottom: 'var(--safe-bottom)',
            }}>
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    height: 'var(--nav-height)',
                }}>
                {items.map(({ id, label, icon: Icon, badge }) => {
                    const active = activeTab === id
                    return (
                        <button
                            key={id}
                            type="button"
                            onClick={() => onSelectTab(id)}
                            aria-current={active ? 'page' : undefined}
                            style={{
                                position: 'relative',
                                border: 'none',
                                background: 'transparent',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 3,
                                color: active ? 'var(--brand-primary)' : 'var(--text-secondary)',
                                fontWeight: active ? 700 : 500,
                                fontSize: 'var(--text-xs)',
                            }}>
                            <span style={{ position: 'relative', display: 'inline-flex' }}>
                                <Icon size={21} strokeWidth={active ? 2.4 : 1.9} />
                                {badge !== undefined && badge > 0 && (
                                    <span
                                        style={{
                                            position: 'absolute',
                                            top: -6,
                                            right: -12,
                                            minWidth: 18,
                                            height: 18,
                                            paddingInline: 5,
                                            borderRadius: 'var(--radius-full)',
                                            backgroundColor: 'var(--brand-accent)',
                                            color: 'var(--brand-accent-ink)',
                                            fontSize: 11,
                                            fontWeight: 700,
                                            display: 'grid',
                                            placeItems: 'center',
                                        }}>
                                        {badge}
                                    </span> 
                                )}
                            </span>
                            <span>{label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}