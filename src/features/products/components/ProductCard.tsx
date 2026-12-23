import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import type { Product } from '@/features/products/types/product.types';

type Props = {
  product: Product;
};

function formatPrice(value?: string) {
  if (!value) return 'See details';

  const amount = Number(value);

  return Number.isFinite(amount)
    ? `₹${amount.toFixed(2)}`
    : value;
}

export default function ProductCard({ product }: Props) {
  return (
    <Link href={`/product/${product.id}`} asChild>
      <Pressable className="w-[153px]" accessibilityRole="link">
        <View className="h-[185px] overflow-hidden rounded-[17px] bg-[#D9DBD5]">
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              contentFit="cover"
              transition={200}
              style={{ width: '100%', height: '100%' }}
              accessibilityLabel={product.name}
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Text className="text-[19px] font-black text-[#9B9E96]">
                NOVA.
              </Text>
            </View>
          )}

          <Pressable
            onPress={(event) => event.stopPropagation()}
            className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-white/90"
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to wishlist`}
          >
            <Text className="text-[17px] text-nova-ink">♡</Text>
          </Pressable>
        </View>

        <Text
          numberOfLines={1}
          className="mt-2 text-[11px] font-extrabold text-nova-ink"
        >
          {product.name}
        </Text>

        <View className="mt-0.5 flex-row items-center gap-1.5">
          <Text className="text-[10px] font-bold text-nova-ink">
            {formatPrice(product.price)}
          </Text>

          {product.compareAtPrice ? (
            <Text className="text-[9px] text-nova-muted line-through">
              {formatPrice(product.compareAtPrice)}
            </Text>
          ) : null}
        </View>
      </Pressable>
    </Link>
  );
}