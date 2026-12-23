import { getSupabaseClient } from '@/lib/supabase';
import { mapProduct } from '../mappers/product.mapper';
import type { Product } from '../types/product.types';

export async function fetchProducts(): Promise<Product[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => mapProduct(row));
}