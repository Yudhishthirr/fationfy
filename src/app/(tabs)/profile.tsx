
import { Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-nova-paper px-6 pt-16">
      <Text className="text-3xl font-black text-nova-ink">
        My Profile<Text className="text-[#83D600]">.</Text>
      </Text>

      <View className="mt-10 items-center rounded-3xl bg-white p-8">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-[#E8F9CE]">
          <Text className="text-3xl font-black text-nova-ink">
            N
          </Text>
        </View>

        <Text className="mt-4 text-xl font-extrabold text-nova-ink">
          Welcome to NOVA
        </Text>

        <Text className="mt-2 text-sm text-nova-muted">
          Your personal fashion space.
        </Text>
      </View>
    </View>
  );
}
