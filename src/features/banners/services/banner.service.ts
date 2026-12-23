import { getSupabaseClient } from '@/lib/supabase';
import { mapBanner } from '../mappers/banner.mapper';
import type { Banner } from '../types/banner.types';

export async function fetchBanners(): Promise<Banner[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('banners')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => mapBanner(row));
}