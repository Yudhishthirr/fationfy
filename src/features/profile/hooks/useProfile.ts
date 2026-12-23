import { useState } from 'react';

import { useAuth } from '@/providers/AuthProvider';
import { profileService } from '../services/profile.service';

export function useProfile() {
  const { session, isLoading } = useAuth();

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

  return {
    user,
    isLoading,
    isLoggingOut,
    logout,
  };
}