import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

export default function HomeSearchBar() {
  return (
    <Pressable
      onPress={() => router.push('/(tabs)/explore')}
      className="mt-5 h-12 flex-row items-center rounded-full bg-white px-4"
      accessibilityRole="button"
      accessibilityLabel="Search products"
    >
      <Text className="mr-3 text-lg text-nova-muted">⌕</Text>

      <Text className="flex-1 text-xs text-nova-muted">
        Search trends, pieces and creators...
      </Text>

      <Text className="text-xs font-bold text-nova-ink">
        Search
      </Text>
    </Pressable>
  );
}