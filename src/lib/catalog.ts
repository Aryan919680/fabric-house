export type GarmentColor = "chalk" | "fern" | "citron" | "black" | "clay" | "white" | "gray" | "red" | "navy" | "blue" | "beige";
export type GarmentShape = "tee" | "long-sleeve" | "crewneck" | "hoodie" | "polo" | "zip-hoodie" | "half-zip";
export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";
export type Product = {
  id: string; name: string; category: "T-shirts" | "Hoodies" | "Sweatshirts" | "Polos";
  description: string; price: number; color: GarmentColor; shape: GarmentShape; note: string;
};
export const products: Product[] = [
  { id: "everyday-tee", name: "The Everyday Tee", category: "T-shirts", description: "Heavy cotton · relaxed fit", price: 34, color: "chalk", shape: "tee", note: "BESTSELLER" },
  { id: "essential-hoodie", name: "The Essential Hoodie", category: "Hoodies", description: "Brushed fleece · easy fit", price: 68, color: "fern", shape: "hoodie", note: "NEW" },
  { id: "soft-crewneck", name: "The Soft Crew", category: "Sweatshirts", description: "Midweight fleece · roomy fit", price: 62, color: "citron", shape: "crewneck", note: "" },
  { id: "weekend-long-sleeve", name: "Weekend Long Sleeve", category: "T-shirts", description: "Soft cotton · easy layers", price: 42, color: "clay", shape: "long-sleeve", note: "" },
  { id: "studio-polo", name: "The Studio Polo", category: "Polos", description: "Cotton piqué · regular fit", price: 46, color: "chalk", shape: "polo", note: "NEW" },
  { id: "heavyweight-tee", name: "The Heavyweight Tee", category: "T-shirts", description: "Dense cotton · oversized fit", price: 44, color: "black", shape: "tee", note: "" },
  { id: "weekend-hoodie", name: "Weekend Hoodie", category: "Hoodies", description: "Soft fleece · relaxed fit", price: 72, color: "chalk", shape: "hoodie", note: "" },
  { id: "heritage-crew", name: "The Heritage Crew", category: "Sweatshirts", description: "Cotton blend · classic fit", price: 58, color: "fern", shape: "crewneck", note: "" },
  { id: "classic-white-tee", name: "Classic White Tee", category: "T-shirts", description: "Combed cotton · regular fit", price: 32, color: "white", shape: "tee", note: "NEW" },
  { id: "graphite-tee", name: "Graphite Oversized Tee", category: "T-shirts", description: "Heavy cotton · oversized fit", price: 44, color: "gray", shape: "tee", note: "NEW" },
  { id: "signal-red-tee", name: "Signal Red Tee", category: "T-shirts", description: "Soft cotton · relaxed fit", price: 36, color: "red", shape: "tee", note: "NEW" },
  { id: "navy-long-sleeve", name: "Navy Long Sleeve", category: "T-shirts", description: "Cotton jersey · regular fit", price: 42, color: "navy", shape: "long-sleeve", note: "NEW" },
  { id: "black-zip-hoodie", name: "Midnight Zip Hoodie", category: "Hoodies", description: "Brushed fleece · full zip", price: 78, color: "black", shape: "zip-hoodie", note: "NEW" },
  { id: "gray-hoodie", name: "Heather Gray Hoodie", category: "Hoodies", description: "Soft fleece · relaxed fit", price: 68, color: "gray", shape: "hoodie", note: "NEW" },
  { id: "red-hoodie", name: "Crimson Pullover Hoodie", category: "Hoodies", description: "Heavy fleece · relaxed fit", price: 72, color: "red", shape: "hoodie", note: "NEW" },
  { id: "sand-zip-hoodie", name: "Sand Zip Hoodie", category: "Hoodies", description: "Cotton blend · full zip", price: 78, color: "beige", shape: "zip-hoodie", note: "NEW" },
  { id: "white-crew", name: "Cloud White Crew", category: "Sweatshirts", description: "Cotton fleece · classic fit", price: 58, color: "white", shape: "crewneck", note: "NEW" },
  { id: "navy-half-zip", name: "Navy Half-Zip Sweatshirt", category: "Sweatshirts", description: "Brushed fleece · half zip", price: 74, color: "navy", shape: "half-zip", note: "NEW" },
  { id: "blue-crew", name: "Cobalt Crewneck", category: "Sweatshirts", description: "Midweight fleece · relaxed fit", price: 62, color: "blue", shape: "crewneck", note: "NEW" },
  { id: "black-polo", name: "Midnight Piqué Polo", category: "Polos", description: "Cotton piqué · regular fit", price: 48, color: "black", shape: "polo", note: "NEW" },
];
export const garmentColorOptions = [
  { id: "chalk", label: "Chalk" }, { id: "fern", label: "Fern" }, { id: "citron", label: "Citron" }, { id: "black", label: "Black" }, { id: "clay", label: "Clay" },
  { id: "white", label: "Pure white" }, { id: "gray", label: "Heather gray" }, { id: "red", label: "Crimson red" },
  { id: "navy", label: "Navy" }, { id: "blue", label: "Cobalt blue" }, { id: "beige", label: "Sand beige" },
] as const;
export const sizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export const categories = ["All pieces", "T-shirts", "Hoodies", "Sweatshirts", "Polos"] as const;
export type CategoryFilter = (typeof categories)[number];
export const formatPrice = (price: number) => new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 2 }).format(price);
export type Artwork = { fileName: string; url: string; scale: number; x: number; y: number; rotation: number };
export type CartLine = { key: string; productId: string; size: Size; color: GarmentColor; quantity: number; artwork: Artwork | null };
