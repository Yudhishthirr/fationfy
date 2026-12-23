
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function WishlistHeader() {
  return (
    <View className="h-[52px] flex-row items-center justify-between px-5">
      <View className="flex-row items-center gap-3">
        <Pressable
          onPress={() => router.back()}
          className="h-9 w-9 items-center justify-center rounded-full bg-white"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={20} color="#171815" />
        </Pressable>

        <Text className="text-[21px] font-black tracking-[-0.5px] text-nova-ink">
          Wishlist
        </Text>
      </View>

      <Pressable
        onPress={() => router.push('/cart')}
        className="h-9 w-9 items-center justify-center rounded-full bg-white"
        accessibilityLabel="Open shopping bag"
      >
        <Ionicons name="bag-outline" size={20} color="#171815" />
      </Pressable>
    </View>
  );
}
