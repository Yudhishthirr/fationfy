
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useRef } from 'react';
import { Alert, Animated, Pressable, Text, View } from 'react-native';

import type { Product } from '@/features/products/types/product.types';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

type Props = {
  product: Product;
};

function formatPrice(value?: number | null) {
  if (value == null) return 'See details';

  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function ProductCard({ product }: Props) {
  const {
    data: wishlist = [],
    addToWishlist,
    removeFromWishlist,
  } = useWishlist();

  const scale = useRef(new Animated.Value(1)).current;

  const isWishlisted = wishlist.some(
    (item) => item.productId === product.id,
  );

  const animateHeart = () => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.35,
        useNativeDriver: true,
        speed: 40,
        bounciness: 12,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 20,
        bounciness: 8,
      }),
    ]).start();
  };

  const handleWishlist = async () => {
    animateHeart();

    try {
      if (isWishlisted) {
        await removeFromWishlist(product.id);
      } else {
        await addToWishlist(product.id);
      }
    } catch (error) {
      Alert.alert(
        'Wishlist',
        error instanceof Error
          ? error.message
          : 'Unable to update your wishlist.',
      );
    }
  };

  return (
    <Link href={`/product/${product.id}`} asChild>
      <Pressable className="w-full" accessibilityRole="link">
        {/* Product Image */}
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

          {/* Wishlist Button */}
          <Pressable
            onPress={(event) => {
              event.stopPropagation();
              void handleWishlist();
            }}
            className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-white/95"
            accessibilityRole="button"
            accessibilityLabel={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
          >
            <Animated.View style={{ transform: [{ scale }] }}>
              <Ionicons
                name={isWishlisted ? 'heart' : 'heart-outline'}
                size={19}
                color={isWishlisted ? '#E54862' : '#171815'}
              />
            </Animated.View>
          </Pressable>
        </View>

        {/* Product Information */}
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

          {product.compareAtPrice != null ? (
            <Text className="text-[9px] text-nova-muted line-through">
              {formatPrice(product.compareAtPrice)}
            </Text>
          ) : null}
        </View>
      </Pressable>
    </Link>
  );
}
