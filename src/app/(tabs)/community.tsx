
import { Text, View } from 'react-native';

export default function CommunityScreen() {
  return (
    <View className="flex-1 bg-nova-paper px-6 pt-16">
      <Text className="text-3xl font-black text-nova-ink">
        Community<Text className="text-[#83D600]">.</Text>
      </Text>

      <Text className="mt-3 text-sm text-nova-muted">
        Fashion is better together.
      </Text>

      <View className="mt-10 rounded-3xl bg-white p-6">
        <Text className="text-xl font-extrabold text-nova-ink">
          Your fashion community
        </Text>
        <Text className="mt-2 text-sm text-nova-muted">
          Share looks, get inspired and connect.
        </Text>
      </View>
    </View>
  );
}
