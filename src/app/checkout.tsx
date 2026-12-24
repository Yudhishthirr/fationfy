
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { useCreateOrder } from '@/features/orders/hooks/useOrders';
import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

import CheckoutDelivery, {
  type DeliveryDetails,
} from '@/features/checkout/components/CheckoutDelivery';

import CheckoutPayment, {
  type PaymentMethod,
} from '@/features/checkout/components/CheckoutPayment';

import CheckoutOrderSummary from '@/features/checkout/components/CheckoutOrderSummary';

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();

  const { data: items = [], isLoading } = useWishlist();
  const createOrderMutation = useCreateOrder();

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('card');

  const [delivery, setDelivery] = useState<DeliveryDetails>({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const subtotal = items.reduce(
    (total, item) =>
      total +
      Number(item.product.price || 0) *
        Number(item.quantity || 1),
    0
  );

  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  function handleDeliveryChange(
    field: keyof DeliveryDetails,
    value: string
  ) {
    setDelivery((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handlePlaceOrder() {
    if (items.length === 0) {
      Alert.alert('Your bag is empty', 'Add products before checkout.');
      return;
    }

    const hasMissingDetails = Object.values(delivery).some(
      (value) => !value.trim()
    );

    if (hasMissingDetails) {
      Alert.alert(
        'Delivery details required',
        'Please complete all delivery address fields.'
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(delivery.phone.trim())) {
      Alert.alert('Invalid phone number', 'Enter a valid 10-digit phone number.');
      return;
    }

    if (!/^[0-9]{6}$/.test(delivery.pincode.trim())) {
      Alert.alert('Invalid PIN code', 'Enter a valid 6-digit PIN code.');
      return;
    }

    createOrderMutation.mutate(
      {
        payment_method: paymentMethod,
        address: {
          name: delivery.name.trim(),
          phone: delivery.phone.trim(),
          address: delivery.address.trim(),
          city: delivery.city.trim(),
          state: delivery.state.trim(),
          pincode: delivery.pincode.trim(),
        },
        items: items.map((item) => ({
          product_id: item.productId,
          quantity: Number(item.quantity || 1),
          size: item.size ?? null,
        })),
      },
      {
        onSuccess: (result) => {
          Alert.alert(
            'Order placed successfully!',
            `Your order ${result.order.order_number} has been created.`,
            [
              {
                text: 'OK',
                onPress: () => router.back(),
              },
            ]
          );
        },
        onError: (error) => {
          Alert.alert(
            'Order failed',
            error instanceof Error
              ? error.message
              : 'Something went wrong. Please try again.'
          );
        },
      }
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#A3FF12" />
        <Text className="mt-3 text-xs text-nova-muted">
          Preparing your checkout...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      className="flex-1 bg-white"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 25,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between py-3">
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F2F2EE]"
            >
              <Ionicons name="arrow-back" size={20} color="#171815" />
            </Pressable>

            <Text className="text-[21px] font-extrabold text-nova-ink">
              Checkout
            </Text>
          </View>

          <View className="h-9 w-9 items-center justify-center rounded-full bg-[#F2F2EE]">
            <Ionicons name="lock-closed-outline" size={16} color="#171815" />
          </View>
        </View>

        {/* Title */}
        <View className="mb-5 mt-3">
          <Text className="text-[10px] font-extrabold tracking-[2px] text-nova-muted">
            NOVA / SECURE CHECKOUT
          </Text>

          <Text className="mt-2 text-[34px] font-black tracking-tight text-nova-ink">
            Almost yours.
          </Text>

          <Text className="mt-1 text-[13px] text-nova-muted">
            Review your details before placing your order.
          </Text>
        </View>

        {/* Delivery */}
        <CheckoutDelivery
          value={delivery}
          onChange={handleDeliveryChange}
        />

        {/* Payment */}
        <CheckoutPayment
          selected={paymentMethod}
          onSelect={setPaymentMethod}
        />

        {/* Order Summary */}
        <CheckoutOrderSummary
          items={items}
          subtotal={subtotal}
        />
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View
        style={{
          paddingBottom: Math.max(insets.bottom, 12),
        }}
        className="border-t border-[#E8E8E3] bg-white px-5 pt-3"
      >
        <View className="mb-3 flex-row items-center justify-center gap-2">
          <Ionicons
            name="lock-closed-outline"
            size={11}
            color="#77786F"
          />

          <Text className="text-[10px] text-nova-muted">
            Secure checkout · {totalQuantity} items
          </Text>
        </View>

        <Pressable
          onPress={handlePlaceOrder}
          disabled={createOrderMutation.isPending || items.length === 0}
          className="h-[46px] flex-row items-center justify-center gap-2 rounded-xl bg-[#A3FF12]"
        >
          {createOrderMutation.isPending ? (
            <ActivityIndicator color="#171815" />
          ) : (
            <>
              <Text className="text-[13px] font-extrabold text-[#171815]">
                Place order · ₹{subtotal.toLocaleString('en-IN')}
              </Text>

              <Ionicons name="arrow-forward" size={17} color="#171815" />
            </>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
