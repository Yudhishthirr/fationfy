import { Ionicons } from '@expo/vector-icons';
import {
  Pressable,
  TextInput,
  View,
} from 'react-native';

type Props = {
  value: string;
  onChangeText: (value: string) => void;
};

export default function ProductSearchBar({
  value,
  onChangeText,
}: Props) {
  return (
    <View className="mx-5 mt-6 h-[52px] flex-row items-center rounded-2xl border border-[#EEEEEA] bg-[#F7F7F4] px-4">

      <Ionicons
        name="search-outline"
        size={20}
        color="#77786F"
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search products, styles..."
        placeholderTextColor="#999990"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        className="ml-3 flex-1 text-[13px] font-medium text-[#171815]"
      />

      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Ionicons
            name="close-circle"
            size={19}
            color="#999990"
          />
        </Pressable>
      )}
    </View>
  );
}