import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  createOrder,
  fetchOrderById,
  fetchOrders,
} from '../services/order.service';

import type { CreateOrderInput } from '../types/order.types';

export const ordersQueryKey = ['orders'];

export const orderQueryKey = (orderId: string) => [
  'orders',
  orderId,
];

// Fetch all orders
export function useOrders() {
  return useQuery({
    queryKey: ordersQueryKey,
    queryFn: fetchOrders,
    staleTime: 2 * 60 * 1000,
  });
}

// Fetch single order
export function useOrder(orderId: string) {
  return useQuery({
    queryKey: orderQueryKey(orderId),
    queryFn: () => fetchOrderById(orderId),
    enabled: Boolean(orderId),
    staleTime: 2 * 60 * 1000,
  });
}

// Create order
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateOrderInput) => createOrder(input),

    onSuccess: (result) => {
      // Refresh orders list
      queryClient.invalidateQueries({
        queryKey: ordersQueryKey,
      });

      // Cache newly created order
      queryClient.setQueryData(
        orderQueryKey(result.order.id),
        result.order,
      );

      // Refresh wishlist after checkout
      queryClient.invalidateQueries({
        queryKey: ['wishlist'],
      });
    },
  });
}