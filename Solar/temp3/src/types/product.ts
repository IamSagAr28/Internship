export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  type: string;
  brand: string;
  wattage?: number;
  efficiency?: number;
  warranty: number;
  description: string;
  benefits: string[];
  specifications: {
    [key: string]: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterOptions {
  priceRange: [number, number];
  wattageRange: [number, number];
  brands: string[];
  types: string[];
  categories: string[];
}

