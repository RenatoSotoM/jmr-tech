export interface SimulatorProduct {
  id: string;
  name: string;
  category: string;
  price: number;
}

export const SIMULATOR_PRODUCTS: SimulatorProduct[] = [
  { id: "p1", name: "Producto 1", category: "Categoría A", price: 12990 },
  { id: "p2", name: "Producto 2", category: "Categoría A", price: 18500 },
  { id: "p3", name: "Producto 3", category: "Categoría B", price: 9990 },
  { id: "p4", name: "Producto 4", category: "Categoría B", price: 24990 },
];
