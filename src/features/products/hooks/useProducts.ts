import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { fetchProductById, fetchProducts, searchProducts } from '../services/product.service';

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

export function useProductSearch(searchTerm: string) {
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 350);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  return useQuery({
    queryKey: ['products', 'search', debouncedSearch],
    queryFn: () => searchProducts(debouncedSearch),
    enabled: debouncedSearch.length >= 2,
    staleTime: 60 * 1000,
  });
}