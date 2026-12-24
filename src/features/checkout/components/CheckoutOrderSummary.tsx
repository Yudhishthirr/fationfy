
import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import type { WishlistItem } from '@/features/wishlist/types/wishlist.types';

type Props = {
  items: WishlistItem[];
  subtotal: number;
};

function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`;
}

export default function CheckoutOrderSummary({
  items,
  subtotal,
}: Props) {
  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  return (
    <View className="mt-6 border-t border-[#E5E5DF] pt-5">
      <Text className="mb-3 text-[10px] font-extrabold tracking-[1.5px] text-nova-muted">
        IN THIS ORDER
      </Text>

      {/* Products */}
      <View className="gap-2">
        {items.map((item) => {
          const product = item.product;
          const quantity = Number(item.quantity || 1);

          return (
            <View
              key={item.id}
              className="flex-row items-center gap-3 rounded-xl bg-[#F2F2EE] p-2"
            >
              {product.imageUrl ? (
                <Image
                  source={{ uri: product.imageUrl }}
                  contentFit="cover"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 9,
                  }}
                />
              ) : (
                <View className="h-[42px] w-[42px] items-center justify-center rounded-lg bg-[#E5E5DF]">
                  <Text className="text-[9px] font-black">
                    NOVA.
                  </Text>
                </View>
              )}

              <View className="flex-1">
                <Text
                  numberOfLines={1}
                  className="text-[11px] font-extrabold text-nova-ink"
                >
                  {product.name}
                </Text>

                <Text className="mt-1 text-[10px] text-nova-muted">
                  Qty: {quantity}
                </Text>
              </View>

              <Text className="text-[11px] font-extrabold text-nova-ink">
                {formatPrice(Number(product.price || 0) * quantity)}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Price Details */}
      <View className="mt-5 gap-3">
        <View className="flex-row justify-between">
          <Text className="text-[13px] text-nova-muted">
            Subtotal · {totalQuantity} items
          </Text>

          <Text className="text-[13px] font-bold text-nova-ink">
            {formatPrice(subtotal)}
          </Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-[13px] text-nova-muted">
            Shipping & taxes
          </Text>

          <Text className="text-[11px] font-semibold text-nova-muted">
            Calculated at checkout
          </Text>
        </View>

        <View className="mt-1 flex-row items-center justify-between">
          <Text className="text-[17px] font-black text-nova-ink">
            Order total*
          </Text>

          <Text className="text-[20px] font-black text-nova-ink">
            {formatPrice(subtotal)}
          </Text>
        </View>

        <Text className="text-[10px] text-nova-muted">
          *Before shipping charges and applicable taxes.
        </Text>
      </View>
    </View>
  );
}
