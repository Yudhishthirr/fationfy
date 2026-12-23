
import { Pressable, Text, View } from 'react-native';

type Props = {
  selectedSize: string | null;
  onPress: () => void;
};

export default function AddToBagButton({
  selectedSize,
  onPress,
}: Props) {
  const disabled = !selectedSize;

  return (
    <View className="border-t border-[#EAEAE5] bg-nova-paper px-5 pb-3 pt-3">
      <Pressable
        disabled={disabled}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        className={`h-[54px] flex-row items-center justify-center rounded-full ${
          disabled
            ? 'bg-[#D9DBD5]'
            : 'bg-[#A3FF12]'
        }`}
      >
        <Text className="text-[12px] font-black tracking-[1px] text-[#171815]">
          {disabled ? 'SELECT A SIZE' : 'ADD TO BAG'}
        </Text>
      </Pressable>
    </View>
  );
}
