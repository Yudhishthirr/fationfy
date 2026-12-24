
import { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

export default function WishlistPromoCode() {
  const [code, setCode] = useState('');

  function handleApply() {
    if (!code.trim()) {
      Alert.alert('Promo code', 'Please enter a promo code.');
      return;
    }

    Alert.alert(
      'Coming soon',
      'Promo code validation is not connected yet.'
    );
  }

  return (
    <View className="mt-5 flex-row items-center rounded-xl bg-[#F2F2EE] px-3">
      <TextInput
        value={code}
        onChangeText={setCode}
        placeholder="Add a promo code"
        placeholderTextColor="#85867F"
        autoCapitalize="characters"
        className="h-12 flex-1 text-[12px] font-medium text-nova-ink"
      />

      <Pressable onPress={handleApply} hitSlop={10}>
        <Text className="text-[12px] font-extrabold text-nova-ink">
          Apply
        </Text>
      </Pressable>
    </View>
  );
}
