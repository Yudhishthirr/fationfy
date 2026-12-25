import type { Product } from '@/features/products/types/product.types';
import { getSupabaseClient } from '@/lib/supabase';
import { mapProduct } from '../mappers/product.mapper';





const supabase = getSupabaseClient();

export async function fetchProducts(
  limit: number = 4
): Promise<Product[]> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;

  return (data ?? []).map((row) => mapProduct(row));
}

export async function fetchProductById(
  productId: string,
): Promise<Product> {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', productId)
    .eq('is_active', true)
    .single();

  if (error) throw error;

  console.log('SUPABASE PRODUCT:', data);
console.log('SUPABASE SIZES:', data.sizes);

const product = mapProduct(data);

console.log('MAPPED PRODUCT:', product);
console.log('MAPPED SIZES:', product.sizes);

return product;

}


export async function searchProducts(searchTerm: string): Promise<Product[]> {
   if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const term = searchTerm
    .trim()
    .replace(/[,%()\\]/g, ' ');

  if (!term) return [];

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .or(`name.ilike.%${term}%,description.ilike.%${term}%`)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => mapProduct(row));
}


export async function fetchProductsPaginated(
  page: number,
  pageSize: number = 10
): Promise<Product[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const from = page * pageSize;
  const to = from + pageSize - 1;

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(from, to);

  if (error) throw error;

  return (data ?? []).map((row) => mapProduct(row));
}