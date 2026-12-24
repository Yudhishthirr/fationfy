
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import WishlistCheckoutBar from '@/features/wishlist/components/WishlistCheckoutBar';
import WishlistDelivery from '@/features/wishlist/components/WishlistDelivery';
import WishlistEmptyState from '@/features/wishlist/components/WishlistEmptyState';
import WishlistGrid from '@/features/wishlist/components/WishlistGrid';
import WishlistHeader from '@/features/wishlist/components/WishlistHeader';
import WishlistPromoCode from '@/features/wishlist/components/WishlistPromoCode';
import WishlistSummary from '@/features/wishlist/components/WishlistSummary';
import WishlistTitle from '@/features/wishlist/components/WishlistTitle';

import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

export default function WishlistScreen() {
  const insets = useSafeAreaInsets();

  const {
    data: items = [],
    isLoading,
    isError,
    error,
    refetch,
    removeFromWishlist,
    isRemoving,
  } = useWishlist();

  const subtotal = items.reduce(
    (total, item) => total + Number(item.product.price || 0),
    0
  );

  if (isLoading) {
    return (
      <SafeAreaView
        edges={['top']}
        className="flex-1 items-center justify-center bg-white"
      >
        <ActivityIndicator size="large" color="#A3FF12" />
        <Text className="mt-3 text-xs text-nova-muted">
          Loading your bag...
        </Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView
        edges={['top']}
        className="flex-1 items-center justify-center bg-white px-6"
      >
        <Text className="text-xl font-black text-nova-ink">
          Something went wrong
        </Text>

        <Text className="mt-2 text-center text-sm text-nova-muted">
          {error instanceof Error
            ? error.message
            : 'Unable to load your bag.'}
        </Text>

        <Text
          onPress={() => refetch()}
          className="mt-5 rounded-xl bg-[#A3FF12] px-6 py-3 font-bold text-nova-ink"
        >
          Try again
        </Text>
      </SafeAreaView>
    );
  }

  if (items.length === 0) {
    return (
      <SafeAreaView
        edges={['top', 'bottom']}
        className="flex-1 bg-white"
      >
        <View className="px-5">
          <WishlistHeader />
        </View>

        <WishlistEmptyState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      className="flex-1 bg-white"
    >
      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 24,
        }}
      >
        {/* Header */}
        <WishlistHeader />

        {/* Title */}
        <WishlistTitle itemCount={items.length} />

        {/* Products */}
        <WishlistGrid
          items={items}
          onRemove={removeFromWishlist}
          isRemoving={isRemoving}
        />

        {/* Order Summary */}
        <WishlistSummary subtotal={subtotal} />

        {/* Promo Code */}
        <WishlistPromoCode />

        {/* Delivery */}
        <WishlistDelivery />
      </ScrollView>

      {/* Fixed Checkout Button */}
      <View
        style={{ paddingBottom: Math.max(insets.bottom, 12) }}
        className="bg-white"
      >
        <WishlistCheckoutBar />
      </View>
    </SafeAreaView>
  );
}
