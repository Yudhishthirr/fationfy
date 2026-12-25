import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useProfile } from '@/features/profile/hooks/useProfile';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user, isLoading, isLoggingOut, logout } = useProfile();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#A3FF12" />
      </View>
    );
  }

  const name =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    'Nova Member';

  const email = user?.email || 'No email available';
  console.log('User:', user);
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        contentContainerStyle={{ padding: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-3xl font-bold text-black">
          Profile
        </Text>

        {/* User Information */}
        <View className="mt-6 rounded-2xl bg-[#F3F3EF] p-5">
          <View className="flex-row items-center gap-4">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-[#A3FF12]">
              <Text className="text-2xl font-bold">
                {name.charAt(0).toUpperCase()}
              </Text>
            </View>

            <View className="flex-1">
              <Text className="text-xs font-semibold text-gray-500">
                NOVA MEMBER
              </Text>

              <Text className="mt-1 text-xl font-bold text-black">
                {name}
              </Text>

              <Text className="mt-1 text-sm text-gray-500">
                {email}
              </Text>
            </View>
          </View>
        </View>

        {/* Account Information */}
        <Text className="mb-3 mt-8 text-lg font-bold">
          Account
        </Text>

        <View className="rounded-2xl border border-gray-200 px-4">
          <View className="border-b border-gray-200 py-4">
            <Text className="text-xs text-gray-500">Email address</Text>
            <Text className="mt-1 font-medium">{email}</Text>
          </View>

          <View className="py-4">
            <Text className="text-xs text-gray-500">Account ID</Text>
            <Text className="mt-1 font-medium" numberOfLines={1}>
              {user?.id}
            </Text>
          </View>
        </View>
        {/* My Orders */}
        <Text className="mb-3 mt-8 text-lg font-bold">
          Shopping
        </Text>

        <Pressable
          onPress={() => router.push('/orders')}
          className="flex-row items-center rounded-2xl border border-gray-200 p-4"
        >
          <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#F3F3EF]">
            <Ionicons
              name="bag-handle-outline"
              size={21}
              color="#171815"
            />
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-sm font-bold text-black">
              My Orders
            </Text>

            <Text className="mt-1 text-xs text-gray-500">
              Track, manage and view your orders
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={18}
            color="#85867F"
          />
        </Pressable>

 {/* My address */}
        <Text className="mb-3 mt-8 text-lg font-bold">
          Address
        </Text>
        <Pressable
          onPress={() => router.push('/address')}
          className="flex-row items-center rounded-2xl border border-gray-200 p-4"
        >
          <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#F3F3EF]">
            <Ionicons
              name="home-outline"
              size={21}
              color="#171815"
            />
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-sm font-bold text-black">
              My Address
            </Text>

            <Text className="mt-1 text-xs text-gray-500">
              Manage your shipping addresses
            </Text>
          </View>

          <Ionicons
             name="home-outline"
            size={18}
            color="#85867F"
          />
        </Pressable>
        {/* Logout */}
        <Pressable
          onPress={logout}
          disabled={isLoggingOut}
          className="mt-8 flex-row items-center justify-center rounded-xl bg-black py-4"
        >
          {isLoggingOut ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="font-bold text-white">
              Log out
            </Text>
          )}
        </Pressable>

        <Text className="mt-5 text-center text-xs text-gray-400">
          NOVA · Your fashion space
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}