import { useQuery } from '@tanstack/react-query';
import { fetchProductById, fetchProducts } from '../services/product.service';

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
  });
}

export function useProductDetails(productId: string) {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchProductById(productId),
    enabled: Boolean(productId),
    staleTime: 5 * 60 * 1000,
  });
}