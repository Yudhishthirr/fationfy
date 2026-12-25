import HomeScreen from '@/features/home/screens/HomeScreen';

import { useBanners } from '@/features/banners/hooks/useBanners';
import { useCategories } from '@/features/categories/hooks/useCategories';
import { useProducts } from '@/features/products/hooks/useProducts';

export default function HomeRoute() {
  const productsQuery = useProducts();
  const categoriesQuery = useCategories();
  const bannersQuery = useBanners();

  const isLoading =
    productsQuery.isLoading ||
    categoriesQuery.isLoading ||
    bannersQuery.isLoading;

  const error =
    productsQuery.error?.message ||
    categoriesQuery.error?.message ||
    bannersQuery.error?.message;

  return (
    <HomeScreen
      products={productsQuery.data ?? []}
      categories={categoriesQuery.data ?? []}
      banners={bannersQuery.data ?? []}
      isLoading={isLoading}
      error={error}
    />
  );
}