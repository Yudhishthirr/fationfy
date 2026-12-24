import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';

import type { OrderWithItems } from '../types/order.types';
import OrderStatus from './OrderStatus';

type Props = {
  order: OrderWithItems;
  onPress: () => void;
};

export default function OrderCard({ order, onPress }: Props) {
  const firstItem = order.items[0];

  const date = new Date(order.created_at).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Pressable
      onPress={onPress}
      className="mb-4 rounded-2xl border border-[#EAEAE5] bg-white p-4"
    >
      <View className="mb-3 flex-row items-center justify-between">
        <View>
          <Text className="text-[10px] text-nova-muted">
            ORDER NUMBER
          </Text>
          <Text className="mt-1 text-xs font-extrabold text-nova-ink">
            {order.order_number}
          </Text>
        </View>

        <OrderStatus status={order.status} />
      </View>

      <View className="h-px bg-[#EEEEEA]" />

      <View className="my-3 flex-row items-center">
        {firstItem?.product_image ? (
          <Image
            source={{ uri: firstItem.product_image }}
            className="h-[76px] w-[68px] rounded-lg bg-[#F2F2EE]"
            resizeMode="cover"
          />
        ) : (
          <View className="h-[76px] w-[68px] items-center justify-center rounded-lg bg-[#F2F2EE]">
            <Ionicons name="image-outline" size={22} color="#85867F" />
          </View>
        )}

        <View className="ml-3 flex-1">
          <Text
            numberOfLines={2}
            className="text-[13px] font-bold text-nova-ink"
          >
            {firstItem?.product_name ?? 'Order items'}
          </Text>

          <Text className="mt-1 text-[11px] text-nova-muted">
            {order.items.length} product
            {order.items.length !== 1 ? 's' : ''}
          </Text>

          <Text className="mt-2 text-[11px] text-nova-muted">
            Ordered on {date}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={18} color="#85867F" />
      </View>

      <View className="h-px bg-[#EEEEEA]" />

      <View className="mt-3 flex-row items-center justify-between">
        <View>
          <Text className="text-[10px] text-nova-muted">
            TOTAL AMOUNT
          </Text>
          <Text className="mt-1 text-[15px] font-black text-nova-ink">
            ₹{Number(order.total).toLocaleString('en-IN')}
          </Text>
        </View>

        <Text className="text-[11px] font-bold text-nova-ink">
          View details
        </Text>
      </View>
    </Pressable>
  );
}