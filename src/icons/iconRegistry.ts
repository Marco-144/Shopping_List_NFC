import {
    Apple,
    Baby,
    Banana,
    Beef,
    Beer,
    BottleWine,
    CakeSlice,
    Carrot,
    Citrus,
    Coffee,
    Cookie,
    Croissant,
    Dog,
    Droplets,
    Egg,
    Fish,
    Flame,
    Grape,
    Ham,
    HeartPulse,
    IceCreamCone,
    Leaf,
    Milk,
    Nut,
    Package,
    Pill,
    Pizza,
    Popcorn,
    Salad,
    Sandwich,
    ScrollText,
    ShoppingBasket,
    Soup,
    Sparkles,
    Sprout,
    Trash2,
    Utensils,
    Wheat,
    Wine,
    type LucideIcon,
} from 'lucide-react'

export type IconGroup = 'alimentos' | 'bebidas' | 'hogar' | 'cuidado'

export interface IconDefinition {
    id: string
    label: string
    keywords: readonly string[]
    group: IconGroup
    Component: LucideIcon
    color: string
    badgeBg: string
}

const GROUP_PALETTES: Record<IconGroup, readonly { color: string; badgeBg: string }[]> = {
    alimentos: [
        { color: '#2b6cb0', badgeBg: '#ebf4ff' }, // azul suave (lácteos/fresco)
        { color: '#c53030', badgeBg: '#fff5f5' }, // rojo suave (frutas/carnes)
        { color: '#b45309', badgeBg: '#fffbeb' }, // ámbar (huevos/granos/pan)
        { color: '#15803d', badgeBg: '#f0fdf4' }, // verde (verduras/hierbas)
        { color: '#be185d', badgeBg: '#fdf2f8' }, // rosa/frambuesa (postres)
    ],
    bebidas: [
        { color: '#0369a1', badgeBg: '#f0f9ff' }, // celeste (agua/líquidos)
        { color: '#78350f', badgeBg: '#fef3c7' }, // café tostado
        { color: '#9d174d', badgeBg: '#fce7f3' }, // vino/frutal
        { color: '#b45309', badgeBg: '#fffbeb' }, // ámbar (cerveza/jugos)
    ],
    hogar: [
        { color: '#0f766e', badgeBg: '#f0fdfa' }, // teal (limpieza)
        { color: '#2f5241', badgeBg: '#eef4f0' }, // verde bosque (despensa/canasta)
        { color: '#c2410c', badgeBg: '#fff7ed' }, // naranja quemado (gas/cocina)
        { color: '#475569', badgeBg: '#f1f5f9' }, // pizarra (bolsas/papel)
    ],
    cuidado: [
        { color: '#e87a4d', badgeBg: '#fff3ed' }, // coral (farmacia)
        { color: '#be123c', badgeBg: '#fff1f2' }, // salud
        { color: '#4338ca', badgeBg: '#eef2ff' }, // índigo (bebé)
        { color: '#0d9488', badgeBg: '#f0fdfa' }, // mascotas/higiene
    ],
}

type IconSeed = Omit<IconDefinition, 'color' | 'badgeBg'> & {
    color?: string
    badgeBg?: string
}

function hydrateRegistry(seeds: readonly IconSeed[]): readonly IconDefinition[] {
    const counters: Record<IconGroup, number> = {
        alimentos: 0,
        bebidas: 0,
        hogar: 0,
        cuidado: 0,
    }

    return seeds.map((seed) => {
        const palette = GROUP_PALETTES[seed.group]
        const slot = palette[counters[seed.group] % palette.length]
        counters[seed.group] += 1

        return {
            ...seed,
            color: seed.color ?? slot.color,
            badgeBg: seed.badgeBg ?? slot.badgeBg,
        }
    })
}

const ICON_SEEDS: readonly IconSeed[] = [
    // Alimentos
    { id: 'milk', label: 'Leche', keywords: ['lacteo', 'carton', 'desayuno'], group: 'alimentos', Component: Milk, color: '#2b6cb0', badgeBg: '#ebf4ff' },
    { id: 'apple', label: 'Fruta', keywords: ['manzana', 'fruta', 'roja'], group: 'alimentos', Component: Apple, color: '#c53030', badgeBg: '#fff5f5' },
    { id: 'banana', label: 'Plátano', keywords: ['banana', 'fruta', 'licuado'], group: 'alimentos', Component: Banana },
    { id: 'citrus', label: 'Cítricos', keywords: ['naranja', 'limon', 'jugo'], group: 'alimentos', Component: Citrus },
    { id: 'grape', label: 'Uvas / Frutos', keywords: ['uva', 'berries', 'fruta'], group: 'alimentos', Component: Grape },
    { id: 'egg', label: 'Huevos', keywords: ['huevo', 'docena', 'proteina'], group: 'alimentos', Component: Egg },
    { id: 'carrot', label: 'Verdura', keywords: ['zanahoria', 'hortaliza', 'caldo'], group: 'alimentos', Component: Carrot },
    { id: 'salad', label: 'Ensalada', keywords: ['lechuga', 'hojas', 'verde'], group: 'alimentos', Component: Salad },
    { id: 'beef', label: 'Carne de res', keywords: ['res', 'bistec', 'proteina', 'asado'], group: 'alimentos', Component: Beef },
    { id: 'ham', label: 'Embutidos / Jamón', keywords: ['jamon', 'tocino', 'salchicha', 'frios'], group: 'alimentos', Component: Ham },
    { id: 'fish', label: 'Pescado', keywords: ['mariscos', 'atun', 'salmon'], group: 'alimentos', Component: Fish },
    { id: 'croissant', label: 'Pan dulce', keywords: ['panaderia', 'bolillo', 'desayuno'], group: 'alimentos', Component: Croissant },
    { id: 'sandwich', label: 'Pan / Sándwich', keywords: ['pan de caja', 'lonche'], group: 'alimentos', Component: Sandwich },
    { id: 'wheat', label: 'Granos / Harina', keywords: ['trigo', 'avena', 'arroz', 'masa'], group: 'alimentos', Component: Wheat },
    { id: 'nut', label: 'Semillas / Nueces', keywords: ['almendra', 'cacahuate', 'nuez'], group: 'alimentos', Component: Nut },
    { id: 'cookie', label: 'Galletas', keywords: ['snack', 'botana', 'dulce'], group: 'alimentos', Component: Cookie },
    { id: 'popcorn', label: 'Botanas', keywords: ['palomitas', 'papas', 'cine'], group: 'alimentos', Component: Popcorn },
    { id: 'cake', label: 'Postre', keywords: ['pastel', 'rebanada', 'dulce'], group: 'alimentos', Component: CakeSlice },
    { id: 'pizza', label: 'Comida rápida', keywords: ['cena', 'congelado'], group: 'alimentos', Component: Pizza },
    { id: 'soup', label: 'Sopas / Caldos', keywords: ['pasta', 'consome', 'olla'], group: 'alimentos', Component: Soup },
    { id: 'ice-cream', label: 'Helado', keywords: ['congelador', 'frio', 'postre'], group: 'alimentos', Component: IceCreamCone },
    { id: 'sprout', label: 'Hierbas', keywords: ['cilantro', 'perejil', 'especias'], group: 'alimentos', Component: Sprout },
    { id: 'leaf', label: 'Orgánico', keywords: ['natural', 'plantas'], group: 'alimentos', Component: Leaf },

    // Bebidas
    { id: 'coffee', label: 'Café', keywords: ['espresso', 'taza', 'mañana'], group: 'bebidas', Component: Coffee },
    { id: 'beer', label: 'Cerveza', keywords: ['cheve', 'reunion', 'frio'], group: 'bebidas', Component: Beer },
    { id: 'wine', label: 'Vino', keywords: ['copa', 'tinto', 'blanco'], group: 'bebidas', Component: Wine },
    { id: 'bottle', label: 'Botella', keywords: ['aceite', 'agua', 'jugo', 'refresco'], group: 'bebidas', Component: BottleWine },
    { id: 'drops', label: 'Agua / Líquidos', keywords: ['garrafon', 'hidratacion', 'suavizante'], group: 'bebidas', Component: Droplets },

    // Hogar y limpieza
    { id: 'package', label: 'Caja / Despensa', keywords: ['paquete', 'abarrotes', 'generico'], group: 'hogar', Component: Package },
    { id: 'basket', label: 'Canasta', keywords: ['mercado', 'super', 'compras'], group: 'hogar', Component: ShoppingBasket },
    { id: 'sparkles', label: 'Limpieza', keywords: ['jabon', 'detergente', 'cloro', 'limpio'], group: 'hogar', Component: Sparkles, color: '#0f766e', badgeBg: '#f0fdfa' },
    { id: 'flame', label: 'Gas / Encendido', keywords: ['estufa', 'carbon', 'cocina'], group: 'hogar', Component: Flame },
    { id: 'utensils', label: 'Cocina', keywords: ['cubiertos', 'platos', 'trastes'], group: 'hogar', Component: Utensils },
    { id: 'paper', label: 'Papel / Notas', keywords: ['servilletas', 'papel higienico', 'rollo'], group: 'hogar', Component: ScrollText },
    { id: 'trash', label: 'Bolsas basura', keywords: ['basurero', 'residuos'], group: 'hogar', Component: Trash2 },

    // Cuidado y botiquín
    { id: 'pill', label: 'Farmacia', keywords: ['pastillas', 'medicina', 'botiquin'], group: 'cuidado', Component: Pill, color: '#e87a4d', badgeBg: '#fff3ed' },
    { id: 'health', label: 'Salud', keywords: ['curacion', 'bienestar', 'botiquin'], group: 'cuidado', Component: HeartPulse },
    { id: 'baby', label: 'Bebé', keywords: ['panales', 'formula', 'infantil'], group: 'cuidado', Component: Baby },
    { id: 'pets', label: 'Mascotas', keywords: ['perro', 'gato', 'croquetas'], group: 'cuidado', Component: Dog },
]

export const ICON_REGISTRY: readonly IconDefinition[] = hydrateRegistry(ICON_SEEDS)

export const DEFAULT_ICON_ID = 'package'

const ICON_MAP = new Map<string, IconDefinition>(
    ICON_REGISTRY.map((item) => [item.id, item])
)

export function getIconDefinition(iconId: string): IconDefinition {
    return ICON_MAP.get(iconId) ?? ICON_MAP.get(DEFAULT_ICON_ID)!
}

function normalizeText(value: string): string {
    return value
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .trim()
}

export function searchIcons(query: string, group?: IconDefinition['group']): IconDefinition[] {
    const cleanQuery = normalizeText(query)

    return ICON_REGISTRY.filter((item) => {
        if (group && item.group !== group) return false
        if (!cleanQuery) return true

        const haystack = [
            item.id,
            item.label,
            item.group,
            item.color,
            item.badgeBg,
            ...item.keywords,
        ]
            .map(normalizeText)
            .join(' ')

        return haystack.includes(cleanQuery)
    })
}

/*
    ICON_MAP (Map) en vez de .find(): cuando renderices 80 o 120 filas en el catálogo, buscar cada icono por id en un Map es O(1) y mantiene los renders fluidos en celulares.
    
    normalizeText con NFD + quitar diacríticos: si se escribe "cafe" sin acento o "lacteo", igual encuentra "Café" y "Lácteos".
    
    Pool inicial de 30 iconos (fácil de ampliar): en lucide-react puedes agregar decenas más con el mismo patrón sin tocar Product ni localStorage.
    
    Fallback garantizado (DEFAULT_ICON_ID): si en el futuro importas un JSON viejo con un icon renombrado, la app no revienta; muestra package.
*/