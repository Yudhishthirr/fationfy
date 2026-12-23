
import { Text, View } from 'react-native';

import type { Product } from '@/features/products/types/product.types';

type Props = {
  product: Product;
};

function formatPrice(value: number) {
  return `₹${value.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })}`;
}

export default function ProductInfo({ product }: Props) {
  const hasDiscount =
    product.compareAtPrice !== null &&
    product.compareAtPrice > product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.compareAtPrice! - product.price) /
          product.compareAtPrice!) *
          100,
      )
    : 0;

  return (
    <View className="mt-5 px-5">
      {/* Product Category */}
      <Text className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-nova-muted">
        NOVA / COLLECTION
      </Text>

      {/* Product Name */}
      <Text className="mt-2 text-[25px] font-black leading-[30px] tracking-[-0.8px] text-nova-ink">
        {product.name}
      </Text>

      {/* Pricing */}
      <View className="mt-3 flex-row items-center gap-2">
        <Text className="text-[19px] font-black text-nova-ink">
          {formatPrice(product.price)}
        </Text>

        {hasDiscount && (
          <>
            <Text className="text-[13px] text-nova-muted line-through">
              {formatPrice(product.compareAtPrice!)}
            </Text>

            <View className="rounded-full bg-nova-lime px-2 py-1">
              <Text className="text-[9px] font-extrabold text-nova-ink">
                {discountPercentage}% OFF
              </Text>
            </View>
          </>
        )}
      </View>

      {/* Description */}
      {product.description ? (
        <Text className="mt-4 text-[12px] leading-[20px] text-nova-muted">
          {product.description}
        </Text>
      ) : null}
    </View>
  );
}
