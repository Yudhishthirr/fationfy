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
  async getProfile() {
    const supabase = getSupabaseClient();

    if (!supabase) {
      throw new Error('Supabase is not configured');
    }

    // Get logged-in user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError) throw authError;

    if (!user) {
      throw new Error('User is not logged in');
    }

    // Fetch profile details
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        id,
        full_name,
        username,
        city,
        phonenumber,
        address,
        state,
        pincode,
        created_at,
        updated_at
      `)
      .eq('id', user.id)
      .single();

    if (error) throw error;

    return data;
  },

  async updateProfile(profileData: {
    full_name: string;
    city: string;
    phonenumber: string;
    address: string;
    state: string;
    pincode: string;
  }) {
    const supabase = getSupabaseClient();

    if (!supabase) {
      throw new Error('Supabase is not configured');
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError) throw authError;
    if (!user) throw new Error('User is not logged in');

    const { data, error } = await supabase
      .from('profiles')
      .update({
        full_name: profileData.full_name,
        city: profileData.city,
        phonenumber: profileData.phonenumber,
        address: profileData.address,
        state: profileData.state,
        pincode: profileData.pincode,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)
      .select()
      .single();

    if (error) throw error;

    return data;
  },
};


// import { getSupabaseClient } from '@/lib/supabase';

// export const profileService = {
  

//   async logout() {
//     const supabase = getSupabaseClient();

//     if (!supabase) {
//       throw new Error('Supabase is not configured');
//     }

//     const { error } = await supabase.auth.signOut();

//     if (error) throw error;
//   },
// };