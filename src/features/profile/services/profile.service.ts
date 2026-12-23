import { getSupabaseClient } from '@/lib/supabase';

export const profileService = {
  async logout() {
    const supabase = getSupabaseClient();

    if (!supabase) {
      throw new Error('Supabase is not configured');
    }

    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  },
};