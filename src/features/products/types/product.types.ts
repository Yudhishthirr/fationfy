export type Product = {
  id: string;
  categoryId: string | null;
  name: string;
  slug: string;
  description?: string;
  price: string;
  compareAtPrice?: string;
  imageUrl?: string;
  sizes: string[];
};