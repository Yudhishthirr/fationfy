
import { Pressable, Text, View } from 'react-native';

type Props = {
  sizes: string[];
  selectedSize: string | null;
  onSelect: (size: string) => void;
};

export default function SizeSelector({
  sizes,
  selectedSize,
  onSelect,
}: Props) {
  const availableSizes = Array.isArray(sizes) ? sizes : [];

  return (
    <View className="mt-6 px-5">
      <View className="flex-row items-center justify-between">
        <Text className="text-[13px] font-black text-nova-ink">
          SELECT SIZE
        </Text>

        <Text className="text-[10px] font-semibold text-nova-muted">
          SIZE GUIDE →
        </Text>
      </View>

      {availableSizes.length > 0 ? (
        <View className="mt-3 flex-row flex-wrap gap-2">
          {availableSizes.map((size) => {
            const isSelected = selectedSize === size;

            return (
              <Pressable
                key={size}
                onPress={() => onSelect(size)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                className={`h-12 min-w-12 items-center justify-center rounded-xl border px-4 ${
                  isSelected
                    ? 'border-[#A3FF12] bg-[#A3FF12]'
                    : 'border-[#E5E5DF] bg-white'
                }`}
              >
                <Text
                  className={`text-[11px] font-extrabold ${
                    isSelected
                      ? 'text-[#171815]'
                      : 'text-nova-ink'
                  }`}
                >
                  {size}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <Text className="mt-3 text-xs text-nova-muted">
          No sizes available.
        </Text>
      )}

      {selectedSize ? (
        <Text className="mt-3 text-[10px] text-nova-muted">
          Selected size: {selectedSize}
        </Text>
      ) : null}
    </View>
  );
}
