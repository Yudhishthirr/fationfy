
import { getSupabaseClient } from '@/lib/supabase';

import { mapProduct } from '@/features/products/mappers/product.mapper';
import type { WishlistItem } from '../types/wishlist.types';

export async function fetchWishlist(): Promise<WishlistItem[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error('Please login to view your wishlist.');
  }

  const { data, error } = await supabase
    .from('wishlist_items')
    .select(`
      id,
      user_id,
      product_id,
      size,
      quantity,
      created_at,
      product:products (*)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? [])
    .filter((item) => item.product)
    .map((item) => ({
      id: item.id,
      userId: item.user_id,
      productId: item.product_id,
      size: item.size,
      quantity: item.quantity,
      createdAt: item.created_at,
      product: mapProduct(item.product),
    }));
}

export async function addToWishlist(
  productId: string,
  size: string
): Promise<void> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error('Please login to save products.');
  }

  const { error } = await supabase
    .from('wishlist_items')
    .upsert(
      {
        user_id: user.id,
        product_id: productId,
        size: size,
        quantity: 1,
      },
      {
        onConflict: 'user_id,product_id',
        ignoreDuplicates: true,
      },
    );

  if (error) throw error;
}

export async function removeFromWishlist(
  productId: string,
): Promise<void> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data: { user }, error: authError } =
    await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error('Please login to manage your wishlist.');
  }

  const { error } = await supabase
    .from('wishlist_items')
    .delete()
    .eq('user_id', user.id)
    .eq('product_id', productId);

  if (error) throw error;
}
