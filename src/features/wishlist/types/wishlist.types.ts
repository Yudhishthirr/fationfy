
import type { Product } from '@/features/products/types/product.types';

export type WishlistItem = {
  id: string;
  userId: string;
  productId: string;
  createdAt: string;
  product: Product;
};

export type WishlistFilter = 'all' | 'clothing' | 'shoes';
