import {
  Apple,
  Baby,
  Beef,
  Beer,
  BottleWine,
  CakeSlice,
  Carrot,
  Coffee,
  Cookie,
  Croissant,
  Droplets,
  Egg,
  Fish,
  Flame,
  HeartPulse,
  IceCreamCone,
  Leaf,
  Milk,
  Package,
  Pill,
  Pizza,
  Salad,
  Sandwich,
  ShoppingBasket,
  Sparkles,
  Sprout,
  Trash2,
  Utensils,
  Wheat,
  Wine,
  type LucideIcon,
} from 'lucide-react'

export interface IconDefinition {
    id: string
    label: string
    keywords: readonly string[]
    group: 'alimentos' | 'bebidas' | 'hogar' | 'cuidado'
    Component: LucideIcon
}

export const ICON_REGISTRY: readonly IconDefinition[] = [
    // Alimentos
  { id: 'milk', label: 'Leche', keywords: ['lacteo', 'carton', 'desayuno'], group: 'alimentos', Component: Milk },
  { id: 'egg', label: 'Huevos', keywords: ['huevo', 'docena', 'proteina'], group: 'alimentos', Component: Egg },
  { id: 'apple', label: 'Fruta', keywords: ['manzana', 'fruta', 'verde'], group: 'alimentos', Component: Apple },
  { id: 'carrot', label: 'Verdura', keywords: ['zanahoria', 'hortaliza', 'caldo'], group: 'alimentos', Component: Carrot },
  { id: 'salad', label: 'Ensalada', keywords: ['lechuga', 'hojas', 'verde'], group: 'alimentos', Component: Salad },
  { id: 'beef', label: 'Carne', keywords: ['res', ' bistec', 'proteina', 'asado'], group: 'alimentos', Component: Beef },
  { id: 'fish', label: 'Pescado', keywords: ['mariscos', 'atun', 'salmon'], group: 'alimentos', Component: Fish },
  { id: 'croissant', label: 'Pan dulce', keywords: ['panaderia', 'bolillo', 'desayuno'], group: 'alimentos', Component: Croissant },
  { id: 'sandwich', label: 'Pan / Sándwich', keywords: ['pan de caja', 'lonche'], group: 'alimentos', Component: Sandwich },
  { id: 'wheat', label: 'Granos / Harina', keywords: ['trigo', 'avena', 'arroz', 'masa'], group: 'alimentos', Component: Wheat },
  { id: 'cookie', label: 'Galletas', keywords: ['snack', 'botana', 'dulce'], group: 'alimentos', Component: Cookie },
  { id: 'cake', label: 'Postre', keywords: ['pastel', 'rebanada', 'dulce'], group: 'alimentos', Component: CakeSlice },
  { id: 'pizza', label: 'Comida rápida', keywords: ['cena', 'congelado'], group: 'alimentos', Component: Pizza },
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
  { id: 'sparkles', label: 'Limpieza', keywords: ['jabon', 'detergente', 'cloro', 'limpio'], group: 'hogar', Component: Sparkles },
  { id: 'flame', label: 'Gas / Encendido', keywords: ['estufa', 'carbon', 'cocina'], group: 'hogar', Component: Flame },
  { id: 'utensils', label: 'Cocina', keywords: ['cubiertos', 'platos', 'trastes'], group: 'hogar', Component: Utensils },
  { id: 'trash', label: 'Bolsas basura', keywords: ['basurero', 'residuos'], group: 'hogar', Component: Trash2 },

  // Cuidado y botiquín
  { id: 'pill', label: 'Farmacia', keywords: ['pastillas', 'medicina', 'botiquin'], group: 'cuidado', Component: Pill },
  { id: 'health', label: 'Salud', keywords: ['curacion', 'bienestar', 'botiquin'], group: 'cuidado', Component: HeartPulse },
  { id: 'baby', label: 'Bebé', keywords: ['panales', 'formula', 'infantil'], group: 'cuidado', Component: Baby },
]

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