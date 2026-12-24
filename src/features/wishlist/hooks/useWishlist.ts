
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import {
  addToWishlist,
  fetchWishlist,
  removeFromWishlist,
} from '../services/wishlist.service';



export const wishlistQueryKey = ['wishlist'];

export function useWishlist() {
  const queryClient = useQueryClient();

  const wishlistQuery = useQuery({
    queryKey: wishlistQueryKey,
    queryFn: fetchWishlist,
    staleTime: 5 * 60 * 1000,
  });

  // const addMutation = useMutation({
  //   mutationFn: addToWishlist,
  //   onSuccess: () => {
  //     queryClient.invalidateQueries({
  //       queryKey: wishlistQueryKey,
  //     });
  //   },
  // });
  const addMutation = useMutation({
  mutationFn: ({
    productId,
    size,
  }: {
    productId: string;
    size: string;
  }) => addToWishlist(productId, size),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: wishlistQueryKey,
    });
  },
});
  const removeMutation = useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: wishlistQueryKey,
      });
    },
  });

  return {
    ...wishlistQuery,
    addToWishlist: addMutation.mutateAsync,
    removeFromWishlist: removeMutation.mutateAsync,
    isAdding: addMutation.isPending,
    isRemoving: removeMutation.isPending,
  };
}
