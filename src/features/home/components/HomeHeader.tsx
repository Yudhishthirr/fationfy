import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

const LIME = '#A3FF12';

export default function HomeHeader() {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-[27px] font-black tracking-[-1.8px] text-nova-ink">
        NOVA<Text style={{ color: LIME }}>.</Text>
      </Text>

      <View className="flex-row items-center gap-3">
        <Pressable
          onPress={() => router.push('/wishlist')}
          className="h-10 w-10 items-center justify-center rounded-full bg-white"
          accessibilityRole="button"
          accessibilityLabel="Open wishlist"
        >
          {/* <Text className="text-[20px] text-nova-ink">♡</Text> */}
          <Ionicons
            name="cart-outline"
            size={20}
            color="#171815"
          />
        </Pressable>

        <Pressable
          onPress={() => router.push('/(tabs)/profile')}
          className="h-10 w-10 items-center justify-center rounded-full bg-white"
          accessibilityRole="button"
          accessibilityLabel="Open profile"
        >
          <Text className="text-[17px] text-nova-ink">◉</Text>
        </Pressable>
      </View>
    </View>
  );
}