
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function WishlistHeader() {
  return (
    <View className="flex-row items-center gap-3 py-3">
      <Pressable
        onPress={() => router.back()}
        className="h-10 w-10 items-center justify-center rounded-full bg-[#F2F2EE]"
      >
        <Ionicons name="arrow-back" size={20} color="#171815" />
      </Pressable>

      <Text className="text-[21px] font-extrabold text-nova-ink">
        Your bag
      </Text>
    </View>
  );
}
