import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductFeed from '../../products/components/ProductFeed';
import CategoryList from '../components/CategoryList';
import HeroBanner from '../components/HeroBanner';
import HomeHeader from '../components/HomeHeader';
import HomeSearchBar from '../components/HomeSearchBar';

import type { Banner } from '@/features/banners/types/banner.types';
import type { Category } from '@/features/categories/types/category.types';
import type { Product } from '@/features/products/types/product.types';



type Props = {
  categories: Category[];
  products: Product[];
  banners: Banner[];
  isLoading: boolean;
  error?: string;
};

export default function HomeScreen({
  categories,
  products,
  banners,
  isLoading,
  error,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState('for-you');

  const visibleProducts = useMemo(() => {
    if (selectedCategory === 'for-you') return products;

    if (selectedCategory === 'new-in') {
      return [...products].reverse();
    }

    const category = categories.find(
      (item) => item.id === selectedCategory,
    );

    if (!category) return products;

    return products.filter(
      (product) =>
        product.categoryId === category.id ||
        product.name?.toLowerCase() ===
          category.label.toLowerCase(),
    );
  }, [categories, products, selectedCategory]);

 

  return (
    <SafeAreaView
      className="flex-1 bg-nova-paper"
      edges={['top']}
    >
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-7"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-5 pt-2">
          <HomeHeader />

          <HomeSearchBar />

          <CategoryList
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <HeroBanner banners={banners} />
        </View>

        <ProductFeed
          products={visibleProducts}
          isLoading={isLoading}
          error={error}
        />
      </ScrollView>
    </SafeAreaView>
  );
}