export type Product = {
  id: string;
  categoryId: string | null;
  name: string;
  slug: string;
  description?: string;
  price: number;
  compareAtPrice: number | null;
  imageUrl?: string;
  sizes: string[];
  isActive: boolean;
  createdAt: string;
};