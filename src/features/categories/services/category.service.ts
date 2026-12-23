import { getSupabaseClient } from '@/lib/supabase';
import { mapCategory } from '../mappers/category.mapper';
import type { Category } from '../types/category.types';

export async function fetchCategories(): Promise<Category[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('name', { ascending: true });

  if (error) throw error;

  return (data ?? []).map((row) => mapCategory(row));
}