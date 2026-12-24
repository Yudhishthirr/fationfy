
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

type Props = {
  disabled?: boolean;
};

export default function WishlistCheckoutBar({
  disabled = false,
}: Props) {
  return (
    <View className="border-t border-[#E8E8E3] bg-white px-5 pb-3 pt-3">
      <Pressable
        disabled={disabled}
        onPress={() => router.push('/checkout')}
        className={`h-[46px] flex-row items-center justify-center gap-2 rounded-xl ${
          disabled ? 'bg-[#D5D5D0]' : 'bg-[#A3FF12]'
        }`}
      >
        <Text className="text-[13px] font-extrabold text-[#171815]">
          Go to checkout
        </Text>

        <Ionicons name="arrow-forward" size={17} color="#171815" />
      </Pressable>
    </View>
  );
}
