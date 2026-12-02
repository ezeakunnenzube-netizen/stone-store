export interface Product {
  id: string;
  name: string;
  origin: string;
  material: string;
  finish: string;
  colorName: string;
  colorHex: string;
  dimensions: string;
  price: number;
  imageUrl: string;
  stockQuantity: number;
  lowStockThreshold: number;
  is_store_owned: boolean;
  vendor_name?: string;
  rating?: number;
  description?: string;
}

export const SIMPLE_STONE_COLORS = [
  { id: 'white', name: 'White', hex: '#ffffff', border: '#d1d5db' },
  { id: 'cream', name: 'Cream', hex: '#fdf6e2', border: '#fef08a' },
  { id: 'beige', name: 'Beige', hex: '#f5f5dc', border: '#eab308' },
  { id: 'grey', name: 'Grey', hex: '#9ca3af', border: '#6b7280' },
  { id: 'black', name: 'Black', hex: '#111827', border: '#374151' },
  { id: 'brown', name: 'Brown', hex: '#78350f', border: '#92400e' },
  { id: 'gold', name: 'Gold', hex: '#d4af37', border: '#ca8a04' },
  { id: 'green', name: 'Green', hex: '#15803d', border: '#166534' },
  { id: 'blue', name: 'Blue', hex: '#1e40af', border: '#1e3a8a' },
  { id: 'red', name: 'Red', hex: '#b91c1c', border: '#991b1b' },
];

export const MATERIAL_OPTIONS = ['All', 'Marble', 'Granite', 'Travertine', 'Quartzite', 'Porcelain Slab', 'Limestone', 'Tile'];
export const FINISH_OPTIONS = ['All', 'Polished', 'High-Gloss', 'Honed', 'Leathered', 'Brushed'];
export const DIMENSION_OPTIONS = [
  'All',
  '60x120',
  '40x40',
  '30x60',
  '60x60',
  '20x20',
  '90x120',
  '90x90',
  '120x120',
  '70x140',
  '40x80',
  '30x30',
  '25x40',
  '90x180',
  '100x100',
  '75x150',
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Nero Marquina Polished",
    origin: "Basque Country, Spain",
    material: "Marble",
    finish: "Polished",
    colorName: "Black",
    colorHex: "#111827",
    dimensions: "60x120",
    price: 145000,
    imageUrl: "/stones/art of extraction image1.jpg",
    stockQuantity: 84,
    lowStockThreshold: 15,
    is_store_owned: true,
    description: "Deep black background with striking natural white calcite veining. Polished to a mirror sheen."
  },
  {
    id: "prod-2",
    name: "Calacatta Gold Bookmatch",
    origin: "Carrara, Italy",
    material: "Porcelain Slab",
    finish: "High-Gloss",
    colorName: "Gold",
    colorHex: "#d4af37",
    dimensions: "120x240",
    price: 210000,
    imageUrl: "/stones/art of extraction image2.jpg",
    stockQuantity: 36,
    lowStockThreshold: 10,
    is_store_owned: true,
    description: "Warm luminous grey-gold veins running through a pure milk-white foundation. Ideal for waterfall islands."
  },
  {
    id: "prod-3",
    name: "Silver Travertine Roman Cut",
    origin: "Tivoli, Italy",
    material: "Travertine",
    finish: "Honed",
    colorName: "Grey",
    colorHex: "#9ca3af",
    dimensions: "60x60",
    price: 115000,
    imageUrl: "/stones/art of extraction image3.jpg",
    stockQuantity: 120,
    lowStockThreshold: 20,
    is_store_owned: true,
    description: "Architectural cross-cut travertine with layered bands of ash, pewter, and silver tones."
  },
  {
    id: "prod-4",
    name: "Laurent Black Quartzite",
    origin: "Brazil",
    material: "Quartzite",
    finish: "Leathered",
    colorName: "Black",
    colorHex: "#111827",
    dimensions: "80x160",
    price: 185000,
    imageUrl: "/stones/art of extraction image4.jpg",
    stockQuantity: 42,
    lowStockThreshold: 12,
    is_store_owned: true,
    description: "Ultra-dense tactile quartzite with caramel and copper linear threads running through midnight obsidian."
  },
  {
    id: "prod-5",
    name: "Statuario Extra Marble",
    origin: "Carrara, Italy",
    material: "Marble",
    finish: "Polished",
    colorName: "White",
    colorHex: "#ffffff",
    dimensions: "60x120",
    price: 195000,
    imageUrl: "/hero/hero-1.jpg",
    stockQuantity: 58,
    lowStockThreshold: 15,
    is_store_owned: true,
    description: "The crown jewel of Italian marble with distinctive bold dark charcoal veining over crisp snowy ground."
  },
  {
    id: "prod-6",
    name: "Nero Antico Granite",
    origin: "Angola",
    material: "Granite",
    finish: "Polished",
    colorName: "Black",
    colorHex: "#111827",
    dimensions: "60x120",
    price: 125000,
    imageUrl: "/hero/hero-2.jpg",
    stockQuantity: 9,
    lowStockThreshold: 15,
    is_store_owned: false,
    vendor_name: "Apex Stone Partners",
    description: "Deep crystalline structure with glistening feldspar flecks. Outstanding heat and scratch resistance."
  },
  {
    id: "prod-7",
    name: "Botticino Classico Marble",
    origin: "Brescia, Italy",
    material: "Marble",
    finish: "Polished",
    colorName: "Cream",
    colorHex: "#fdf6e2",
    dimensions: "60x60",
    price: 98000,
    imageUrl: "/hero/hero-3.jpg",
    stockQuantity: 110,
    lowStockThreshold: 20,
    is_store_owned: true,
    description: "Warm beige background dotted with delicate hazelnut patches and light golden veins."
  },
  {
    id: "prod-8",
    name: "Verde Alpi Luxury Marble",
    origin: "Aosta Valley, Italy",
    material: "Marble",
    finish: "Honed",
    colorName: "Green",
    colorHex: "#15803d",
    dimensions: "60x120",
    price: 168000,
    imageUrl: "/hero/hero-4.jpg",
    stockQuantity: 28,
    lowStockThreshold: 10,
    is_store_owned: false,
    vendor_name: "Verona Quarries Ltd",
    description: "A dark alpine emerald green stone crisscrossed by fine white calcite filaments."
  },
  {
    id: "prod-9",
    name: "Taj Mahal Quartzite",
    origin: "Ceará, Brazil",
    material: "Quartzite",
    finish: "Polished",
    colorName: "Beige",
    colorHex: "#f5f5dc",
    dimensions: "80x160",
    price: 235000,
    imageUrl: "/hero/hero-5.jpg",
    stockQuantity: 19,
    lowStockThreshold: 10,
    is_store_owned: true,
    description: "Soft amber tones with flowing crystalline wave patterns that rival fine marble while offering superior durability."
  },
  {
    id: "prod-10",
    name: "Carrara Bianco Micro-Tile",
    origin: "Italy",
    material: "tile",
    finish: "Polished",
    colorName: "White",
    colorHex: "#ffffff",
    dimensions: "40x40",
    price: 68000,
    imageUrl: "/stones/art of extraction image1.jpg",
    stockQuantity: 240,
    lowStockThreshold: 30,
    is_store_owned: true,
    description: "Classic fine-grained Italian marble tiles, perfect for luxury bathroom flooring and accent walls."
  },
  {
    id: "prod-11",
    name: "Blue Bahia Granite",
    origin: "Bahia, Brazil",
    material: "Granite",
    finish: "Polished",
    colorName: "Blue",
    colorHex: "#1e40af",
    dimensions: "60x120",
    price: 280000,
    imageUrl: "/hero/hero-2.jpg",
    stockQuantity: 14,
    lowStockThreshold: 8,
    is_store_owned: false,
    vendor_name: "Atlantic Slab Depot",
    description: "Exotic rich cobalt and azure natural sodalite granite, one of the rarest stones quarried."
  },
  {
    id: "prod-12",
    name: "Pietra Grey Limestone",
    origin: "Isfahan",
    material: "Limestone",
    finish: "Honed",
    colorName: "Grey",
    colorHex: "#9ca3af",
    dimensions: "60x120",
    price: 135000,
    imageUrl: "/stones/art of extraction image3.jpg",
    stockQuantity: 75,
    lowStockThreshold: 15,
    is_store_owned: true,
    description: "Velvety smoke-grey stone with crisp horizontal chalk-white lines creating sleek modern contrast."
  }
];

export function calculatePiecesPerSqm(dimensions: string): number {
  if (!dimensions) return 1.39;
  const parts = dimensions.toLowerCase().split('x').map(s => parseFloat(s.trim()));
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    const areaPerPieceM2 = (parts[0] / 100) * (parts[1] / 100);
    return parseFloat((1 / areaPerPieceM2).toFixed(2));
  }
  return 1.39;
}
