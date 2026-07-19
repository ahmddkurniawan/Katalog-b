export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  imageUrl: string;
  shopeeUrl: string; // The Shopee product link
  isAvailable: boolean;
  rating?: number;
  salesCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Category = 'Semua' | 'Fashion' | 'Elektronik' | 'Rumah Tangga' | 'Kecantikan' | 'Aksesoris';
