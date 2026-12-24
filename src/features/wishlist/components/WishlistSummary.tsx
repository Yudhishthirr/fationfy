
import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

type Props = {
  subtotal: number;
};

function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`;
}

export default function WishlistSummary({ subtotal }: Props) {
  return (
    <View className="mt-5 border-t border-[#E5E5DF] pt-5">
      {/* Shipping Banner */}
      <View className="mb-5 flex-row items-center gap-2 rounded-xl bg-[#EFF8DC] px-3 py-4">
        <Ionicons name="cube-outline" size={17} color="#171815" />

        <Text className="flex-1 text-[11px] font-extrabold text-nova-ink">
          Your bag is ready for checkout.
        </Text>

        <Ionicons name="checkmark" size={18} color="#171815" />
      </View>

      {/* Price Details */}
      <View className="gap-3">
        <View className="flex-row justify-between">
          <Text className="text-[13px] text-nova-muted">
            Subtotal
          </Text>

          <Text className="text-[13px] font-bold text-nova-ink">
            {formatPrice(subtotal)}
          </Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-[13px] text-nova-muted">
            Shipping
          </Text>

          <Text className="text-[12px] font-semibold text-nova-ink">
            Calculated at checkout
          </Text>
        </View>

        <View className="mt-1 flex-row items-center justify-between">
          <Text className="text-[17px] font-black text-nova-ink">
            Estimated total
          </Text>

          <Text className="text-[19px] font-black text-nova-ink">
            {formatPrice(subtotal)}
          </Text>
        </View>
      </View>

      <Text className="mt-3 text-[10px] text-nova-muted">
        Shipping and applicable taxes are calculated at checkout.
      </Text>
    </View>
  );
}
