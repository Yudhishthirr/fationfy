
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import type { WishlistItem } from '../types/wishlist.types';

type Props = {
  item: WishlistItem;
  onRemove: (productId: string) => void;
};

function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`;
}

export default function WishlistCard({ item, onRemove }: Props) {
  const product = item.product;

  return (
    <View className="flex-1">
      {/* Product Image */}
      <View className="relative overflow-hidden rounded-[17px] bg-[#E6E6E0]">
        <Pressable
          onPress={() =>
            router.push(`/product/${product.id}`)
          }
        >
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              contentFit="cover"
              transition={250}
              style={{
                width: '100%',
                aspectRatio: 1,
              }}
              accessibilityLabel={product.name}
            />
          ) : (
            <View className="aspect-square items-center justify-center">
              <Text className="text-xl font-black text-[#999B92]">
                NOVA.
              </Text>
            </View>
          )}
        </Pressable>

        {/* Remove Wishlist */}
        <Pressable
          onPress={() => onRemove(product.id)}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${product.name} from wishlist`}
          className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-white"
        >
          <Ionicons
            name="heart"
            size={17}
            color="#171815"
          />
        </Pressable>
      </View>

      {/* Product Information */}
      <Text
        numberOfLines={1}
        className="mt-2 text-[12px] font-extrabold text-nova-ink"
      >
        {product.name}
      </Text>

      <Text className="mt-1 text-[11px] text-nova-muted">
        {formatPrice(product.price)}
      </Text>

      {/* View Item */}
      <Pressable
        onPress={() =>
          router.push(`/product/${product.id}`)
        }
        className="mt-2 h-[31px] items-center justify-center rounded-lg bg-[#F0F0EB]"
      >
        <Text className="text-[10px] font-bold text-nova-ink">
          View item
        </Text>
      </Pressable>
    </View>
  );
}
