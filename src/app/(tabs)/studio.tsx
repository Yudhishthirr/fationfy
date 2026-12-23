
import { Text, View } from 'react-native';

export default function StudioScreen() {
  return (
    <View className="flex-1 bg-nova-paper px-6 pt-16">
      <Text className="text-3xl font-black text-nova-ink">
        Studio<Text className="text-[#83D600]">.</Text>
      </Text>

      <Text className="mt-3 text-sm text-nova-muted">
        Create something uniquely yours.
      </Text>

      <View className="mt-10 rounded-3xl bg-[#E8F9CE] p-6">
        <Text className="text-xl font-extrabold text-nova-ink">
          AI Fashion Studio ✨
        </Text>
        <Text className="mt-2 text-sm text-nova-ink">
          Your creative fashion space is coming soon.
        </Text>
      </View>
    </View>
  );
}
