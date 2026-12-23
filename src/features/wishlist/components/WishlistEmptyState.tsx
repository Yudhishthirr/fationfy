
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function WishlistEmptyState() {
  return (
    <View className="mx-5 mt-10 items-center rounded-[22px] bg-white px-6 py-10">
      <View className="h-16 w-16 items-center justify-center rounded-full bg-[#F0F0EB]">
        <Ionicons
          name="heart-outline"
          size={29}
          color="#171815"
        />
      </View>

      <Text className="mt-5 text-lg font-black text-nova-ink">
        Nothing saved yet
      </Text>

      <Text className="mt-2 text-center text-xs leading-5 text-nova-muted">
        Your favourite pieces deserve a place here.
        Explore NOVA and save the ones you love.
      </Text>

      <Pressable
        onPress={() => router.push('/(tabs)/explore')}
        className="mt-6 rounded-full bg-[#A3FF12] px-7 py-3"
      >
        <Text className="text-[11px] font-black text-[#171815]">
          EXPLORE NOVA
        </Text>
      </Pressable>
    </View>
  );
}
