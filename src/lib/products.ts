export type Product = {
  id: string;
  name: string;
  price: number;
};

const SEED: Product[] = [
  { id: "1", name: "Laptop", price: 899 },
  { id: "2", name: "Mouse", price: 29 },
  { id: "3", name: "Keyboard", price: 79 },
];

type ProductsGlobal = typeof globalThis & {
  __securityTestProducts?: Product[];
};

function getProductsStore(): Product[] {
  const g = globalThis as ProductsGlobal;
  if (!g.__securityTestProducts) {
    g.__securityTestProducts = SEED.map((p) => ({ ...p }));
  }
  return g.__securityTestProducts;
}

export function listProducts(): Product[] {
  return [...getProductsStore()];
}

export function getProduct(id: string): Product | undefined {
  return getProductsStore().find((p) => p.id === id);
}

export function addProduct(name: string, price: number): Product {
  const products = getProductsStore();
  const id = String(
    products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1,
  );
  const product: Product = { id, name, price };
  products.push(product);
  return product;
}

export function deleteProduct(id: string): boolean {
  const products = getProductsStore();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  products.splice(index, 1);
  return true;
}