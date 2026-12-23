
import { useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import WishlistEmptyState from '@/features/wishlist/components/WishlistEmptyState';
import WishlistFilters from '@/features/wishlist/components/WishlistFilters';
import WishlistGrid from '@/features/wishlist/components/WishlistGrid';
import WishlistHeader from '@/features/wishlist/components/WishlistHeader';
import WishlistTitle from '@/features/wishlist/components/WishlistTitle';

import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

import type { WishlistFilter } from '@/features/wishlist/types/wishlist.types';

export default function WishlistScreen() {
  const [selectedFilter, setSelectedFilter] =
    useState<WishlistFilter>('all');

  const {
    data: wishlist = [],
    isLoading,
    isError,
    error,
    refetch,
    removeFromWishlist,
    isRemoving,
  } = useWishlist();

  const visibleItems = useMemo(() => {
    if (selectedFilter === 'all') {
      return wishlist;
    }

    return wishlist.filter((item) => {
      const categoryName =
        item.product.name?.toLowerCase() ?? '';

      if (selectedFilter === 'shoes') {
        return categoryName.includes('shoe') ||
          categoryName.includes('footwear');
      }

      return (
        categoryName.includes('clothing') ||
        categoryName.includes('apparel')
      );
    });
  }, [wishlist, selectedFilter]);

  const handleRemove = async (productId: string) => {
    try {
      await removeFromWishlist(productId);
    } catch (error) {
      Alert.alert(
        'Unable to remove',
        error instanceof Error
          ? error.message
          : 'Please try again.',
      );
    }
  };

  return (
    <SafeAreaView
      className="flex-1 bg-nova-paper"
      edges={['top']}
    >
      <WishlistHeader />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-7"
      >
        <WishlistTitle count={wishlist.length} />

        <WishlistFilters
          selectedFilter={selectedFilter}
          onSelect={setSelectedFilter}
        />

        {isLoading ? (
          <View className="h-[250px] items-center justify-center">
            <ActivityIndicator size="large" color="#171815" />
            <Text className="mt-3 text-xs text-nova-muted">
              Loading your keepers...
            </Text>
          </View>
        ) : isError ? (
          <View className="mx-5 mt-8 items-center">
            <Text className="text-sm font-bold text-nova-ink">
              Couldn't load your wishlist
            </Text>

            <Text className="mt-2 text-center text-xs text-nova-muted">
              {error instanceof Error
                ? error.message
                : 'Something went wrong.'}
            </Text>

            <Text
              onPress={() => refetch()}
              className="mt-4 font-bold text-nova-ink"
            >
              Try again
            </Text>
          </View>
        ) : wishlist.length === 0 ? (
          <WishlistEmptyState />
        ) : visibleItems.length === 0 ? (
          <View className="mx-5 mt-10 items-center">
            <Text className="text-sm font-bold text-nova-ink">
              No items in this category
            </Text>
            <Text className="mt-2 text-xs text-nova-muted">
              Try another filter.
            </Text>
          </View>
        ) : (
          <WishlistGrid
            items={visibleItems}
            onRemove={handleRemove}
          />
        )}

        {!isLoading && !isError && wishlist.length > 0 ? (
          <Text className="mt-4 text-center text-[9px] font-extrabold tracking-[1.5px] text-nova-muted">
            SAVED TO YOUR NOVA WISHLIST
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
