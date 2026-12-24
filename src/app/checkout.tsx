
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { useWishlist } from '@/features/wishlist/hooks/useWishlist';

import CheckoutPayment, {
  type PaymentMethod,
} from '@/features/checkout/components/CheckoutPayment';

import CheckoutOrderSummary from '@/features/checkout/components/CheckoutOrderSummary';

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();

  const {
    data: items = [],
    isLoading,
  } = useWishlist();

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('card');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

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

  function handlePlaceOrder() {
    if (items.length === 0) {
      Alert.alert('Your bag is empty', 'Add products before checkout.');
      return;
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      Alert.alert(
        'Delivery address required',
        'Please enter your name, phone number and delivery address.'
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Alert.alert(
        'Invalid phone number',
        'Please enter a valid 10-digit phone number.'
      );
      return;
    }

    Alert.alert(
      'Checkout UI ready',
      `Selected payment: ${
        paymentMethod === 'card'
          ? 'Card (Visa)'
          : paymentMethod === 'upi'
            ? 'UPI'
            : 'Cash on delivery'
      }.\n\nOrder placement and payment processing still need to be connected.`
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
              <Ionicons
                name="arrow-back"
                size={20}
                color="#171815"
              />
            </Pressable>

            <Text className="text-[21px] font-extrabold text-nova-ink">
              Checkout
            </Text>
          </View>

          <View className="h-9 w-9 items-center justify-center rounded-full bg-[#F2F2EE]">
            <Ionicons
              name="lock-closed-outline"
              size={16}
              color="#171815"
            />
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

        {/* Delivery Address */}
        <View>
          <Text className="mb-3 text-[10px] font-extrabold tracking-[1.5px] text-nova-muted">
            DELIVERY ADDRESS
          </Text>

          <View className="gap-3 rounded-xl bg-[#F2F2EE] p-3">
            <View className="flex-row items-center gap-2">
              <Ionicons name="location-outline" size={17} color="#171815" />
              <Text className="text-[12px] font-extrabold text-nova-ink">
                Delivery details
              </Text>
            </View>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Full name"
              placeholderTextColor="#85867F"
              className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
            />

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder="10-digit phone number"
              placeholderTextColor="#85867F"
              keyboardType="phone-pad"
              maxLength={10}
              className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
            />

            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="House no., street, area, city, PIN code"
              placeholderTextColor="#85867F"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              className="min-h-[76px] rounded-lg bg-white px-3 py-3 text-xs text-nova-ink"
            />
          </View>
        </View>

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
          disabled={isPlacingOrder || items.length === 0}
          className="h-[46px] flex-row items-center justify-center gap-2 rounded-xl bg-[#A3FF12]"
        >
          <Text className="text-[13px] font-extrabold text-[#171815]">
            Place order · ₹{subtotal.toLocaleString('en-IN')}
          </Text>

          <Ionicons
            name="arrow-forward"
            size={17}
            color="#171815"
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
