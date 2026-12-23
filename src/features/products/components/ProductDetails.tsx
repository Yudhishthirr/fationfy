
import { Text, View } from 'react-native';

import type { Product } from '../types/product.types';

type Props = {
  product: Product;
};

export default function ProductDetails({ product }: Props) {
  return (
    <View className="mx-5 mt-7 border-t border-[#E5E5DF] pt-5">
      <Text className="text-[13px] font-black tracking-wide text-nova-ink">
        PRODUCT DETAILS
      </Text>

      <View className="mt-4 gap-3">
        <View className="flex-row justify-between">
          <Text className="text-xs text-nova-muted">Product</Text>
          <Text className="text-xs font-semibold text-nova-ink">
            {product.name}
          </Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-xs text-nova-muted">Product code</Text>
          <Text className="text-xs font-semibold text-nova-ink">
            {product.slug}
          </Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-xs text-nova-muted">Available sizes</Text>
          <Text className="text-xs font-semibold text-nova-ink">
            {product.sizes.length}
          </Text>
        </View>
      </View>
    </View>
  );
}
