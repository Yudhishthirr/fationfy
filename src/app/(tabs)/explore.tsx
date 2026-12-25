
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCategories } from '@/features/categories/hooks/useCategories';
import ProductFeed from '@/features/products/components/ProductFeed';
import ProductSearchBar from '@/features/products/components/ProductSearchBar';

import {
  useInfiniteProducts,
  useProductSearch,
} from '@/features/products/hooks/useProducts';

export default function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchText, setSearchText] = useState('');

  const { data: categories = [] } = useCategories();

  // Paginated products
  const {
    data: productPages,
    isLoading: isProductsLoading,
    error: productsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteProducts();

  // Search products
  const {
    data: searchResults = [],
    isLoading: isSearchLoading,
    isFetching: isSearching,
    error: searchError,
  } = useProductSearch(searchText);

  const isSearchActive = searchText.trim().length >= 2;

  // Flatten paginated products
  const allProducts = useMemo(
    () => productPages?.pages.flat() ?? [],
    [productPages]
  );

  // Select products or search results
  const currentProducts = isSearchActive
    ? searchResults
    : allProducts;

  // Apply category filter
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return currentProducts;
    }

    return currentProducts.filter(
      (product) => product.categoryId === selectedCategory
    );
  }, [currentProducts, selectedCategory]);

  const currentLoading = isSearchActive
    ? isSearchLoading || isSearching
    : isProductsLoading;

  const currentError = isSearchActive
    ? searchError
    : productsError;

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      className="flex-1 bg-white"
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 py-4">
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F2F2EE]"
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color="#171815"
              />
            </Pressable>

            <Text className="text-[21px] font-extrabold text-nova-ink">
              Explore
            </Text>
          </View>

          <Pressable
            onPress={() => router.push('/wishlist')}
            className="h-10 w-10 items-center justify-center rounded-full bg-[#F2F2EE]"
          >
            <Ionicons
              name="bag-outline"
              size={20}
              color="#171815"
            />
          </Pressable>
        </View>

        {/* Heading */}
        <View className="mt-4 px-5">
          <Text className="text-[10px] font-extrabold tracking-[2px] text-nova-muted">
            NOVA / EXPLORE
          </Text>

          <Text className="mt-2 text-[34px] font-black tracking-[-1px] text-nova-ink">
            Find your style.
          </Text>

          <Text className="mt-2 text-[13px] text-nova-muted">
            Discover pieces made for your everyday.
          </Text>
        </View>

        {/* Search */}
        <ProductSearchBar
          value={searchText}
          onChangeText={setSearchText}
        />

        {/* Search Results Heading */}
        <View className="mt-5 flex-row items-center justify-between px-5">
          <Text className="text-[16px] font-black text-nova-ink">
            {isSearchActive ? 'Search results' : 'All pieces'}
          </Text>

          <Text className="text-[11px] font-medium text-nova-muted">
            {currentLoading
              ? 'Loading...'
              : `${filteredProducts.length} items loaded`}
          </Text>
        </View>

        {/* Products */}
        <ProductFeed
          products={filteredProducts}
          isLoading={currentLoading}
          error={currentError?.message}
          showHeader={false}
          limit={0}
        />

        {/* Load More */}
        {!isSearchActive &&
          !isProductsLoading &&
          hasNextPage && (
            <Pressable
              onPress={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="mx-5 mt-4 h-12 items-center justify-center rounded-xl bg-[#F2F2EE]"
            >
              {isFetchingNextPage ? (
                <ActivityIndicator color="#171815" />
              ) : (
                <Text className="text-xs font-bold text-nova-ink">
                  Load More
                </Text>
              )}
            </Pressable>
          )}

        {/* End of products */}
        {!isSearchActive &&
          !hasNextPage &&
          !isProductsLoading &&
          allProducts.length > 0 && (
            <Text className="px-5 pt-5 text-center text-[10px] font-bold tracking-[1.5px] text-nova-muted">
              YOU'VE SEEN IT ALL · NOVA
            </Text>
          )}

        {/* Footer */}
        {isSearchActive && !currentLoading && filteredProducts.length > 0 && (
          <Text className="px-5 pt-5 text-center text-[10px] font-bold tracking-[1.5px] text-nova-muted">
            DISCOVERED AT NOVA
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
