
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';

import { useAuth } from '@/providers/AuthProvider';
import { profileService } from '../services/profile.service';

type ProfileData = {
  full_name: string;
  city: string;
  phonenumber: string;
  address: string;
  state: string;
  pincode: string;
};

export function useProfile() {
  const { session, isLoading } = useAuth();
  const queryClient = useQueryClient();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const user = session?.user;

  const logout = async () => {
    try {
      setIsLoggingOut(true);
      await profileService.logout();
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const getProfile = useCallback(async () => {
    try {
      return await profileService.getProfile();
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      throw error;
    }
  }, []);

  const {
    mutateAsync: updateProfile,
    isPending: isUpdatingProfile,
  } = useMutation({
    mutationFn: (profileData: ProfileData) =>
      profileService.updateProfile(profileData),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['profile'],
      });
    },

    onError: (error) => {
      console.error('Failed to update profile:', error);
    },
  });

  return {
    user,
    isLoading,
    isLoggingOut,
    logout,
    getProfile,
    updateProfile,
    isUpdatingProfile,
  };
}
