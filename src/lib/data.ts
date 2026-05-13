export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  images: string[];
}

export const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eternity Diamond Ring',
    price: 1299.00,
    description: 'A stunning gold diamond engagement ring featuring a brilliant-cut center stone and a pavé band. Perfect for declaring your eternal love.',
    category: 'Rings',
    images: [
      '/images/ring_main.png',
      '/images/ring_side.png',
      '/images/ring_worn.png',
    ],
  },
  {
    id: '2',
    name: 'Classic Gold Band',
    price: 499.00,
    description: 'A timeless 18k solid gold band with a smooth, polished finish. Simple, elegant, and perfect for everyday wear.',
    category: 'Rings',
    images: [
      '/images/ring_side.png',
      '/images/ring_main.png',
    ],
  },
  {
    id: '3',
    name: 'Diamond Pendant Necklace',
    price: 899.00,
    description: 'An elegant gold necklace featuring a stunning diamond pendant that catches the light beautifully from every angle.',
    category: 'Necklaces',
    images: [
      '/images/product_necklace.png',
      '/images/hero_banner.png',
    ],
  },
  {
    id: '4',
    name: 'Sapphire Drop Earrings',
    price: 1599.00,
    description: 'Exquisite drop earrings featuring deep blue sapphires surrounded by a halo of sparkling diamonds.',
    category: 'Earrings',
    images: [
      '/images/product_earrings.png',
    ],
  },
  {
    id: '5',
    name: 'Gold Tennis Bracelet',
    price: 2499.00,
    description: 'A luxurious gold tennis bracelet lined with brilliant diamonds. A statement piece that exudes sophistication and grace.',
    category: 'Bracelets',
    images: [
      '/images/product_bracelet.png',
    ],
  },
  {
    id: '6',
    name: 'Pearl Stud Earrings',
    price: 299.00,
    description: 'Classic freshwater pearl stud earrings. The epitome of understated elegance, suitable for any occasion.',
    category: 'Earrings',
    images: [
      '/images/product_earrings.png',
    ],
  }
];

export function getProductsByCategory(category: string): Product[] {
  if (category === 'All') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
