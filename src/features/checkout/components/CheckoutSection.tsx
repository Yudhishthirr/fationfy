
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  actionLabel?: string;
  onPress?: () => void;
};

export default function CheckoutSection({
  title,
  subtitle,
  icon,
  actionLabel = 'Edit',
  onPress,
}: Props) {
  return (
    <View className="mb-4">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-base font-extrabold text-nova-ink">
          {title}
        </Text>

        <Pressable onPress={onPress}>
          <Text className="text-xs font-bold text-nova-muted">
            {actionLabel}
          </Text>
        </Pressable>
      </View>

      <View className="flex-row items-center rounded-2xl bg-[#F0F0EB] p-4">
        <View className="mr-3 h-11 w-11 items-center justify-center rounded-xl bg-white">
          <Ionicons
            name={icon}
            size={21}
            color="#171815"
          />
        </View>

        <View className="flex-1">
          <Text className="text-sm font-bold text-nova-ink">
            {title === 'Delivery Address' ? 'Delivery details' : subtitle}
          </Text>

          <Text className="mt-1 text-xs leading-5 text-nova-muted">
            {title === 'Delivery Address' ? subtitle : ''}
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={18}
          color="#999B92"
        />
      </View>
    </View>
  );
}
