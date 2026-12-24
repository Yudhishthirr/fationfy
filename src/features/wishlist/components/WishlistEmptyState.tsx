
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function WishlistEmptyState() {
  return (
    <View className="flex-1 items-center justify-center px-8 py-20">
      <View className="mb-5 h-20 w-20 items-center justify-center rounded-full bg-[#F2F2EE]">
        <Ionicons name="bag-outline" size={34} color="#171815" />
      </View>

      <Text className="text-xl font-black text-nova-ink">
        Your bag is empty
      </Text>

      <Text className="mt-2 text-center text-sm leading-6 text-nova-muted">
        Looks like you haven't added anything yet.
        Explore our collection and find something you love.
      </Text>

      <Pressable
        onPress={() => router.push('/(tabs)/explore')}
        className="mt-6 rounded-xl bg-[#A3FF12] px-8 py-4"
      >
        <Text className="text-xs font-extrabold text-nova-ink">
          Explore collection
        </Text>
      </Pressable>
    </View>
  );
}
