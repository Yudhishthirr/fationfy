import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { fetchProductById, fetchProducts, fetchProductsPaginated, searchProducts } from '../services/product.service';


import { useInfiniteQuery } from '@tanstack/react-query';


export function useInfiniteProducts() {
  return useInfiniteQuery({
    queryKey: ['products', 'paginated'],

    queryFn: ({ pageParam }) =>
      fetchProductsPaginated(pageParam, 10),

    initialPageParam: 0,

    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 10) {
        return undefined;
      }

      return allPages.length;
    },

    staleTime: 5 * 60 * 1000,
  });
}


export function useProducts(limit = 2) {
  return useQuery({
    queryKey: ['products', limit],
    queryFn: () => fetchProducts(limit),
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