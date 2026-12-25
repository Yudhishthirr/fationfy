import { Link } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from 'react-native';

import type { Product } from '@/features/products/types/product.types';
import ProductCard from './ProductCard';

type Props = {
  products: Product[];
  isLoading?: boolean;
  error?: string;
  showHeader?: boolean;
  limit?: number;
};

export default function ProductFeed({
  products,
  isLoading = false,
  error,
  showHeader = true,
  limit = 10,
}: Props) {
  const displayedProducts = limit
    ? products.slice(0, limit)
    : products;

  return (
    <View className="mt-5">
      {showHeader && (
        <View className="flex-row items-center justify-between px-5">
          <View>
            <Text className="text-[17px] font-black tracking-[-0.4px] text-nova-ink">
              Trending now
            </Text>
            <Text className="mt-0.5 text-[10px] text-nova-muted">
              {/* Pieces making moves this week */}
            </Text>
          </View>

          <Link href="/(tabs)/explore" asChild>
            <Pressable className="rounded-full bg-white px-3 py-2">
              <Text className="text-[10px] font-bold text-nova-ink">
                View all →
              </Text>
            </Pressable>
          </Link>
        </View>
      )}

      {isLoading ? (
        <View className="h-[190px] items-center justify-center">
          <ActivityIndicator color="#171815" />
        </View>
      ) : displayedProducts.length > 0 ? (
        <FlatList
          data={displayedProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperClassName="gap-3"
          contentContainerClassName="gap-4 px-5 pb-2"
          renderItem={({ item }) => (
            <View className="flex-1">
              <ProductCard product={item} />
            </View>
          )}
        />
      ) : (
        <View className="mx-5 min-h-[135px] items-center justify-center rounded-[18px] bg-white px-6">
          <Text className="text-center text-xs leading-5 text-nova-muted">
            {error || 'No products available right now.'}
          </Text>
        </View>
      )}
    </View>
  );
}