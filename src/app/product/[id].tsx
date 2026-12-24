
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddToBagButton from '@/features/products/components/AddToBagButton';
import ProductDetails from '@/features/products/components/ProductDetails';
import ProductGallery from '@/features/products/components/ProductGallery';
import ProductInfo from '@/features/products/components/ProductInfo';
import SizeSelector from '@/features/products/components/SizeSelector';
import { useProductDetails } from '@/features/products/hooks/useProducts';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useProductDetails(id);

  const {
  addToWishlist,
} = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  console.log('Selected Size:', selectedSize);



const handleWishlist = async () => {
  if (!selectedSize) {
    Alert.alert('Select size', 'Please select a size first.');
    return;
  }

  try {
    await addToWishlist({
      productId: id,
      size: selectedSize,
    });

    router.replace('/wishlist');
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    Alert.alert(
      'Wishlist',
      error instanceof Error
        ? error.message
        : 'Unable to update your wishlist.',
    );
  }
};


  
  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-nova-paper">
        <ActivityIndicator size="large" color="#171815" />
        <Text className="mt-3 text-xs text-nova-muted">
          Loading product...
        </Text>
      </SafeAreaView>
    );
  }

  if (isError || !product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-nova-paper px-6">
        <Text className="text-xl font-black text-nova-ink">
          Product unavailable
        </Text>

        <Text className="mt-2 text-center text-xs text-nova-muted">
          {error?.message ?? 'We could not find this product.'}
        </Text>

        <Pressable
          onPress={() => refetch()}
          className="mt-5 rounded-full bg-nova-ink px-6 py-3"
        >
          <Text className="text-xs font-bold text-white">
            Try again
          </Text>
        </Pressable>

        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-xs font-bold text-nova-ink">
            Go back
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className="flex-1 bg-nova-paper"
      edges={['top', 'bottom']}
    >
      {/* Header */}
      <View className="h-[52px] flex-row items-center justify-between px-5">
        <Pressable
          onPress={() => router.back()}
          hitSlop={10}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color="#171815" />
        </Pressable>

        <Text className="text-[19px] font-black tracking-[3px] text-nova-ink">
          NOVA.
        </Text>

        <Pressable
          onPress={() =>
            Alert.alert('Wishlist', 'Wishlist functionality coming soon.')
          }
          hitSlop={10}
          accessibilityLabel="Add to wishlist"
        >
          <Ionicons name="heart-outline" size={23} color="#171815" />
        </Pressable>
      </View>

      {/* Product Content */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-8"
      >
        <ProductGallery
          imageUrl={product.imageUrl}
          productName={product.name}
        />

        <ProductInfo product={product} />

        <SizeSelector
          sizes={product.sizes}
          selectedSize={selectedSize}
          onSelect={setSelectedSize}
        />

        <ProductDetails product={product} />

        {/* Shipping Information */}
        <View className="mx-5 mt-7 rounded-2xl bg-white p-4">
          <View className="flex-row items-center gap-3">
            <Ionicons
              name="car-outline"
              size={20}
              color="#171815"
            />

            <View className="flex-1">
              <Text className="text-xs font-bold text-nova-ink">
                Delivery information
              </Text>
              <Text className="mt-1 text-[10px] text-nova-muted">
                Delivery availability and charges will be confirmed at checkout.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Button */}
      <AddToBagButton
        selectedSize={selectedSize}
        onPress={handleWishlist}
        // onPress={() => {
        //   if (!selectedSize) return;

        //   Alert.alert(
        //     'Size selected',
        //     `${product.name} (${selectedSize}) is ready to add to your bag. Cart integration is coming next.`,
        //   );
        // }}
      />
    </SafeAreaView>
  );
}
