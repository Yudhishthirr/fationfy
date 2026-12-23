// import { Image } from 'expo-image';
// import { Link, router } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { useCallback, useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Pressable,
//   ScrollView,
//   Text,
//   View,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { getSupabaseClient } from '@/lib/supabase';

// type CatalogRow = Record<string, unknown>;

// type Category = {
//   id: string;
//   label: string;
// };

// type Product = {
//   id: string;
//   name: string;
//   imageUrl?: string;
//   price?: string;
//   compareAtPrice?: string;
//   categoryId?: string;
//   categoryName?: string;
// };

// type Banner = {
//   title: string;
//   eyebrow?: string;
//   subtitle?: string;
//   imageUrl?: string;
//   actionLabel?: string;
//   productId?: string;
// };

// const PAPER = '#EDEEE9';
// const INK = '#171815';
// const LIME = '#A3FF12';

// function firstValue(row: CatalogRow, fields: string[]): unknown {
//   for (const field of fields) {
//     const value = row[field];
//     if (value !== null && value !== undefined && value !== '') return value;
//   }
//   return undefined;
// }

// function textValue(row: CatalogRow, fields: string[]): string | undefined {
//   const value = firstValue(row, fields);
//   return typeof value === 'string' || typeof value === 'number' ? String(value) : undefined;
// }

// function mapCategory(row: CatalogRow): Category {
//   return {
//     id: textValue(row, ['id', 'slug', 'name', 'title']) ?? '',
//     label: textValue(row, ['name', 'title', 'label']) ?? 'Category',
//   };
// }

// function mapProduct(row: CatalogRow): Product {
//   const price = firstValue(row, ['price', 'sale_price', 'amount']);
//   const compareAtPrice = firstValue(row, ['compare_at_price', 'original_price', 'list_price']);
//   return {
//     id: textValue(row, ['id', 'product_id', 'slug']) ?? '',
//     name: textValue(row, ['name', 'title', 'product_name']) ?? 'NOVA essential',
//     imageUrl: textValue(row, ['image_url', 'image', 'thumbnail_url', 'cover_image', 'photo_url']),
//     price: typeof price === 'number' || typeof price === 'string' ? String(price) : undefined,
//     compareAtPrice: typeof compareAtPrice === 'number' || typeof compareAtPrice === 'string'
//       ? String(compareAtPrice)
//       : undefined,
//     categoryId: textValue(row, ['category_id']),
//     categoryName: textValue(row, ['category_name']),
//   };
// }

// function mapBanner(row: CatalogRow): Banner {
//   return {
//     title: textValue(row, ['title', 'name', 'headline']) ?? 'AFTERHOURS',
//     eyebrow: textValue(row, ['eyebrow', 'tagline', 'label']),
//     subtitle: textValue(row, ['subtitle', 'description', 'body']),
//     imageUrl: textValue(row, ['image_url', 'image', 'banner_image', 'cover_image']),
//     actionLabel: textValue(row, ['button_text', 'cta_label', 'action_label']) ?? 'Shop the drop',
//     productId: textValue(row, ['product_id']),
//   };
// }

// async function readRows(tableNames: string[]): Promise<CatalogRow[]> {
//   const supabase = getSupabaseClient();
//   if (!supabase) return [];

//   let lastError: Error | null = null;
//   for (const tableName of tableNames) {
//     const { data, error } = await supabase.from(tableName).select('*').limit(24);
//     if (!error) return (data ?? []) as CatalogRow[];
//     lastError = error;
//   }
//   throw lastError ?? new Error('Could not load catalog data.');
// }

// function formatPrice(value?: string): string {
//   if (!value) return 'See details';
//   const amount = Number(value);
//   return Number.isFinite(amount) ? `$${amount.toFixed(2)}` : value;
// }

// export default function HomeScreen() {
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [banners, setBanners] = useState<Banner[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState('for-you');
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadError, setLoadError] = useState('');

//   const loadHomeData = useCallback(async () => {
//     const supabase = getSupabaseClient();
//     if (!supabase) {
//       setLoadError('Connect Supabase to load Nova products.');
//       setIsLoading(false);
//       return;
//     }

//     setIsLoading(true);
//     setLoadError('');
//     const results = await Promise.allSettled([
//       readRows(['categories', 'category']),
//       readRows(['products', 'product']),
//       readRows(['banners', 'banner']),
//     ]);

//     const [categoryResult, productResult, bannerResult] = results;
//     if (categoryResult.status === 'fulfilled') {
//       setCategories(categoryResult.value.map(mapCategory).filter((item) => item.id));
//     }
//     if (productResult.status === 'fulfilled') {
//       setProducts(productResult.value.map(mapProduct).filter((item) => item.id));
//     }
//     if (bannerResult.status === 'fulfilled') {
//       setBanners(bannerResult.value.map(mapBanner));
//     }

//     const failed = results.filter((result) => result.status === 'rejected');
//     if (failed.length === results.length) {
//       setLoadError('Could not load the home catalog. Check your Supabase tables and read policies.');
//     }
//     setIsLoading(false);
//   }, []);

//   useEffect(() => {
//     void Promise.resolve().then(loadHomeData);
//   }, [loadHomeData]);

//   const banner = banners[0] ?? {
//     title: 'AFTERHOURS',
//     eyebrow: 'DROP 04  /  LIVE NOW',
//     subtitle: 'Made for wherever the night goes.',
//     actionLabel: 'Shop the drop',
//   };

//   const visibleProducts = useMemo(() => {
//     if (selectedCategory === 'for-you') return products;
//     if (selectedCategory === 'new-in') return [...products].reverse();
//     const category = categories.find((item) => item.id === selectedCategory);
//     if (!category) return products;
//     return products.filter((product) =>
//       product.categoryId === category.id || product.categoryName?.toLowerCase() === category.label.toLowerCase()
//     );
//   }, [categories, products, selectedCategory]);

//   const categoryOptions = [
//     { id: 'for-you', label: 'For you' },
//     { id: 'new-in', label: 'New in' },
//     ...categories,
//   ];

//   return (
//     <SafeAreaView className="flex-1" style={{ backgroundColor: PAPER }} edges={['top']}>
//       <StatusBar style="dark" />
//       <ScrollView
//         className="flex-1"
//         contentContainerClassName="pb-7"
//         showsVerticalScrollIndicator={false}
//       >
//         <View className="px-5 pt-2">
//           <View className="flex-row items-center justify-between">
//             <Text className="text-[27px] font-black tracking-[-1.8px] text-nova-ink">
//               NOVA<Text style={{ color: LIME }}>.</Text>
//             </Text>
//             <View className="flex-row items-center gap-3">
//               <Pressable
//                 onPress={() => router.push('/wishlist')}
//                 accessibilityRole="button"
//                 accessibilityLabel="Open wishlist"
//                 className="h-10 w-10 items-center justify-center rounded-full bg-white"
//               >
//                 <Text className="text-[20px] text-nova-ink">♡</Text>
//               </Pressable>
//               <Pressable
//                 onPress={() => router.push('/(tabs)/profile')}
//                 accessibilityRole="button"
//                 accessibilityLabel="Open profile"
//                 className="h-10 w-10 items-center justify-center rounded-full bg-white"
//               >
//                 <Text className="text-[17px] text-nova-ink">◉</Text>
//               </Pressable>
//             </View>
//           </View>

//           <ScrollView
//             horizontal
//             className="mt-4"
//             contentContainerClassName="gap-2 pr-5"
//             showsHorizontalScrollIndicator={false}
//           >
//             {categoryOptions.map((category) => {
//               const selected = selectedCategory === category.id;
//               return (
//                 <Pressable
//                   key={category.id}
//                   onPress={() => setSelectedCategory(category.id)}
//                   className={`rounded-full px-4 py-[9px] ${selected ? 'bg-nova-ink' : 'bg-white'}`}
//                   accessibilityRole="button"
//                   accessibilityState={{ selected }}
//                 >
//                   <Text className={`text-[11px] font-bold ${selected ? 'text-white' : 'text-nova-ink'}`}>
//                     {category.label}
//                   </Text>
//                 </Pressable>
//               );
//             })}
//           </ScrollView>

//           <View className="mt-5 overflow-hidden rounded-[21px] bg-[#171815]">
//             {banner.imageUrl ? (
//               <Image
//                 source={{ uri: banner.imageUrl }}
//                 contentFit="cover"
//                 transition={250}
//                 style={{ position: 'absolute', width: '100%', height: '100%' }}
//                 accessibilityLabel={banner.title}
//               />
//             ) : null}
//             <View pointerEvents="none" className="absolute inset-0 bg-black/45" />
//             <View className="min-h-[218px] justify-end p-[17px]">
//               <Text className="text-[9px] font-extrabold tracking-[1.3px] text-nova-lime">
//                 {banner.eyebrow ?? 'DROP 04  /  LIVE NOW'}
//               </Text>
//               <Text className="mt-2 text-[31px] font-black leading-[33px] tracking-[-1.4px] text-white">
//                 {banner.title}
//               </Text>
//               <Text className="mt-1 max-w-[230px] text-[11px] text-white/80">
//                 {banner.subtitle ?? 'Made for wherever the night goes.'}
//               </Text>
//               <Pressable
//                 onPress={() => banner.productId && router.push(`/product/${banner.productId}`)}
//                 className="mt-4 self-start rounded-full bg-nova-lime px-4 py-[9px]"
//                 accessibilityRole="button"
//               >
//                 <Text className="text-[10px] font-extrabold text-nova-ink">{banner.actionLabel}</Text>
//               </Pressable>
//             </View>
//           </View>
//         </View>

//         <View className="mt-6 flex-row items-center justify-between px-5">
//           <View>
//             <Text className="text-[17px] font-black tracking-[-0.4px] text-nova-ink">Trending now</Text>
//             <Text className="mt-0.5 text-[10px] text-nova-muted">Pieces making moves this week</Text>
//           </View>
//           <Link href="/(tabs)/explore" asChild>
//             <Pressable accessibilityRole="link" className="rounded-full bg-white px-3 py-2">
//               <Text className="text-[10px] font-bold text-nova-ink">View all  →</Text>
//             </Pressable>
//           </Link>
//         </View>

//         {isLoading ? (
//           <View className="h-[190px] items-center justify-center">
//             <ActivityIndicator color={INK} />
//           </View>
//         ) : visibleProducts.length ? (
//           <ScrollView
//             horizontal
//             className="mt-3"
//             contentContainerClassName="gap-3 px-5 pb-2"
//             showsHorizontalScrollIndicator={false}
//           >
//             {visibleProducts.slice(0, 10).map((product) => (
//               <Link key={product.id} href={`/product/${product.id}`} asChild>
//                 <Pressable className="w-[153px]" accessibilityRole="link">
//                   <View className="h-[185px] overflow-hidden rounded-[17px] bg-[#D9DBD5]">
//                     {product.imageUrl ? (
//                       <Image
//                         source={{ uri: product.imageUrl }}
//                         contentFit="cover"
//                         transition={200}
//                         style={{ width: '100%', height: '100%' }}
//                         accessibilityLabel={product.name}
//                       />
//                     ) : (
//                       <View className="flex-1 items-center justify-center bg-[#D8DAD3]">
//                         <Text className="text-[19px] font-black tracking-[-1px] text-[#9B9E96]">NOVA.</Text>
//                       </View>
//                     )}
//                     <Pressable
//                       onPress={(event) => event.stopPropagation()}
//                       className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-white/90"
//                       accessibilityRole="button"
//                       accessibilityLabel={`Add ${product.name} to wishlist`}
//                     >
//                       <Text className="text-[17px] text-nova-ink">♡</Text>
//                     </Pressable>
//                   </View>
//                   <Text numberOfLines={1} className="mt-2 text-[11px] font-extrabold text-nova-ink">
//                     {product.name}
//                   </Text>
//                   <View className="mt-0.5 flex-row items-center gap-1.5">
//                     <Text className="text-[10px] font-bold text-nova-ink">{formatPrice(product.price)}</Text>
//                     {product.compareAtPrice ? (
//                       <Text className="text-[9px] text-nova-muted line-through">{formatPrice(product.compareAtPrice)}</Text>
//                     ) : null}
//                   </View>
//                 </Pressable>
//               </Link>
//             ))}
//           </ScrollView>
//         ) : (
//           <View className="mx-5 mt-3 min-h-[135px] items-center justify-center rounded-[18px] bg-white px-6">
//             {loadError ? (
//               <Text className="text-center text-xs leading-5 text-nova-muted">{loadError}</Text>
//             ) : (
//               <Text className="text-center text-xs leading-5 text-nova-muted">New pieces are landing soon. Check back for the latest drop.</Text>
//             )}
//           </View>
//         )}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }




// import { Text, View } from "react-native";

// const HomeScreen = () => {
//   return (
//     <View className="flex-1 items-center justify-center bg-white">
//       <Text className="text-3xl font-bold text-black">
//         Hello Nova 👋
//       </Text>
//     </View>
//   );
// };

// export default HomeScreen;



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