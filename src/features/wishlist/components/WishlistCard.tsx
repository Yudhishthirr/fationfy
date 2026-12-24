
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import type { WishlistItem } from '../types/wishlist.types';

type Props = {
  item: WishlistItem;
  onRemove: (productId: string) => void;
  isRemoving?: boolean;
};

function formatPrice(price: number) {
  return `₹${Number(price || 0).toLocaleString('en-IN')}`;
}

export default function WishlistCard({
  item,
  onRemove,
  isRemoving = false,
}: Props) {
  const product = item.product;

  return (
    <View className="flex-row gap-3">
      {/* Product Image */}
      <Pressable
        onPress={() => router.push(`/product/${product.id}`)}
        className="w-[88px] overflow-hidden rounded-[16px] bg-[#E9E9E3]"
      >
        {product.imageUrl ? (
          <Image
            source={{ uri: product.imageUrl }}
            contentFit="cover"
            transition={250}
            style={{
              width: '100%',
              aspectRatio: 0.85,
            }}
            accessibilityLabel={product.name}
          />
        ) : (
          <View className="aspect-[0.85] items-center justify-center">
            <Text className="font-black text-[#999B92]">
              NOVA.
            </Text>
          </View>
        )}
      </Pressable>

      {/* Product Details */}
      <View className="flex-1 justify-between py-2">
        <View className="flex-row items-start justify-between">
          <Pressable
            className="flex-1 pr-2"
            onPress={() => router.push(`/product/${product.id}`)}
          >
            <Text
              numberOfLines={2}
              className="text-[13px] font-extrabold leading-5 text-nova-ink"
            >
              {product.name}
            </Text>
          </Pressable>

          <Text className="text-[13px] font-extrabold text-nova-ink">
            {formatPrice(product.price)}
          </Text>
        </View>

        <Text className="mt-2 text-[11px] text-nova-muted">
          Size: {item.size}
        </Text>
        <Text className="mt-2 text-[11px] text-nova-muted">
          Qty: {item.quantity}
        </Text>
        <View className="mt-auto flex-row items-center justify-between">
          <Pressable
            onPress={() => router.push(`/product/${product.id}`)}
          >
            <Text className="text-[11px] font-semibold text-nova-ink">
              View item
            </Text>
          </Pressable>

          <Pressable
            disabled={isRemoving}
            onPress={() => onRemove(product.id)}
            hitSlop={8}
          >
            <Text className="text-[10px] font-medium text-nova-muted">
              {isRemoving ? 'Removing...' : 'Remove'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
