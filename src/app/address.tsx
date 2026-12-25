
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import CheckoutDelivery, {
  type DeliveryDetails,
} from '@/features/checkout/components/CheckoutDelivery';

import { useProfile } from '@/features/profile/hooks/useProfile';

export default function AddressScreen() {
  const {
    getProfile,
    updateProfile,
    isUpdatingProfile,
  } = useProfile();

  const [delivery, setDelivery] = useState<DeliveryDetails>({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [isLoading, setIsLoading] = useState(true);

  // Fetch profile details
  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const profile = await getProfile();

        if (!isMounted || !profile) return;

        setDelivery({
          name: profile.full_name ?? '',
          phone: profile.phonenumber ?? '',
          address: profile.address ?? '',
          city: profile.city ?? '',
          state: profile.state ?? '',
          pincode: profile.pincode ?? '',
        });
      } catch (error) {
        console.log('Profile fetch error:', error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [getProfile]);

  // Handle input changes
  const handleDeliveryChange = (
    field: keyof DeliveryDetails,
    value: string
  ) => {
    setDelivery((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Save updated address
  const handleSaveAddress = async () => {
    try {
      await updateProfile({
        full_name: delivery.name,
        phonenumber: delivery.phone,
        address: delivery.address,
        city: delivery.city,
        state: delivery.state,
        pincode: delivery.pincode,
      });

      Alert.alert('Success', 'Your address has been updated successfully.');
    } catch (error) {
      Alert.alert(
        'Update failed',
        'Unable to update your address. Please try again.'
      );
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#A3FF12" />
        <Text className="mt-3 text-xs text-nova-muted">
          Loading your address...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      className="flex-1 bg-white"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 30,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center gap-3 py-4">
          <Pressable
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center rounded-full bg-[#F2F2EE]"
          >
            <Ionicons name="arrow-back" size={20} color="#171815" />
          </Pressable>

          <Text className="text-[21px] font-extrabold text-nova-ink">
            My Address
          </Text>
        </View>

        {/* Title */}
        <View className="mb-6 mt-4">
          <Text className="text-[10px] font-extrabold tracking-[2px] text-nova-muted">
            NOVA / DELIVERY
          </Text>

          <Text className="mt-2 text-[30px] font-black text-nova-ink">
            Delivery details.
          </Text>

          <Text className="mt-2 text-[13px] text-nova-muted">
            Manage your personal delivery information.
          </Text>
        </View>

        {/* Delivery Form */}
        <CheckoutDelivery
          value={delivery}
          onChange={handleDeliveryChange}
        />

        {/* Save Button */}
        <Pressable
          onPress={handleSaveAddress}
          disabled={isUpdatingProfile}
          className="mt-6 h-[48px] flex-row items-center justify-center gap-2 rounded-xl bg-[#A3FF12]"
        >
          {isUpdatingProfile ? (
            <ActivityIndicator size="small" color="#171815" />
          ) : (
            <>
              <Text className="text-[13px] font-extrabold text-[#171815]">
                Save Address
              </Text>

              <Ionicons
                name="arrow-forward"
                size={17}
                color="#171815"
              />
            </>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
