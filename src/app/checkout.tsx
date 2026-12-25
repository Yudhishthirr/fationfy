
import { useEffect, useState } from 'react';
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

import CheckoutPayment, {
  type PaymentMethod,
} from '@/features/checkout/components/CheckoutPayment';

import CheckoutOrderSummary from '@/features/checkout/components/CheckoutOrderSummary';
import { useProfile } from '@/features/profile/hooks/useProfile';

type DeliveryDetails = {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();

  const { data: items = [], isLoading } = useWishlist();
  const createOrderMutation = useCreateOrder();

  const { getProfile } = useProfile();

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

  const [isProfileLoading, setIsProfileLoading] = useState(true);

  // Fetch profile and populate delivery details
  useEffect(() => {
    let isMounted = true;

    const fetchProfile = async () => {
      try {
        const profile = await getProfile();

        if (!isMounted || !profile) return;

        setDelivery({
          name: profile.full_name ?? '',
          phone: profile.phonenumber ?? '',
          address: profile.address ?? '',
          city: profile.city ?? '',
          state: profile.state ?? '',
          pincode: profile.pincode ?? '',
        });
      } catch (error) {
        console.log('Failed to fetch profile:', error);

        Alert.alert(
          'Profile Error',
          'Unable to load your delivery details. Please try again.'
        );
      } finally {
        if (isMounted) {
          setIsProfileLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [getProfile]);

  // Calculate subtotal
  const subtotal = items.reduce(
    (total, item) =>
      total +
      Number(item.product.price || 0) *
        Number(item.quantity || 1),
    0
  );

  // Calculate total quantity
  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  // Place order
  const handlePlaceOrder = () => {
    if (isProfileLoading) return;

    const requiredFields = [
      delivery.name,
      delivery.phone,
      delivery.address,
      delivery.city,
      delivery.state,
      delivery.pincode,
    ];

    if (requiredFields.some((field) => !field.trim())) {
      Alert.alert(
        'Incomplete Delivery Details',
        'Please update your delivery details in your profile before placing an order.',
        [
          {
            text: 'Edit Profile',
            onPress: () => router.push('/address'),
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
      return;
    }

    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add products before ordering.');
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
  };

  // Loading screen
  if (isLoading || isProfileLoading) {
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

        {/* Delivery Details */}
        <View className="mb-6 rounded-2xl border border-[#E8E8E3] p-4">
          <View className="mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Ionicons
                name="location-outline"
                size={18}
                color="#171815"
              />

              <Text className="text-base font-extrabold text-nova-ink">
                Delivery Details
              </Text>
            </View>

            <Pressable onPress={() => router.push('/address')}>
              <Text className="text-xs font-bold text-nova-ink">
                Edit Address
              </Text>
            </Pressable>
          </View>

          <Text className="text-sm font-semibold text-nova-ink">
            {delivery.name}
          </Text>

          <Text className="mt-1 text-xs text-nova-muted">
            {delivery.phone}
          </Text>

          <Text className="mt-2 text-xs leading-5 text-nova-muted">
            {delivery.address}, {delivery.city}, {delivery.state} -{' '}
            {delivery.pincode}
          </Text>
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
          disabled={
            createOrderMutation.isPending ||
            items.length === 0 ||
            isProfileLoading
          }
          className="h-[46px] flex-row items-center justify-center gap-2 rounded-xl bg-[#A3FF12]"
        >
          {createOrderMutation.isPending ? (
            <ActivityIndicator color="#171815" />
          ) : (
            <>
              <Text className="text-[13px] font-extrabold text-[#171815]">
                Place order · ₹{subtotal.toLocaleString('en-IN')}
              </Text>

              <Ionicons
                name="arrow-forward"
                size={17}
                color="#171815"
              />
            </>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
