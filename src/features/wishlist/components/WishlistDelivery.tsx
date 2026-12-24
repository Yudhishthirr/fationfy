
import { Text, View } from 'react-native';

export default function WishlistDelivery() {
  return (
    <View className="mt-4 rounded-2xl bg-[#F2F2EE] p-4">
      <Text className="text-[9px] font-extrabold tracking-[1.5px] text-nova-muted">
        DELIVERY
      </Text>

      <Text className="mt-2 text-[12px] font-bold text-nova-ink">
        Delivery details available at checkout
      </Text>
    </View>
  );
}
