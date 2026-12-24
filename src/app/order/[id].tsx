
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import OrderStatus from '@/features/orders/components/OrderStatus';
import { useOrder } from '@/features/orders/hooks/useOrders';

import type { OrderStatus as OrderStatusType } from '@/features/orders/types/order.types';

const trackingSteps: {
  status: OrderStatusType;
  title: string;
  description: string;
}[] = [
  {
    status: 'pending',
    title: 'Order placed',
    description: 'Your order has been received.',
  },
  {
    status: 'confirmed',
    title: 'Order confirmed',
    description: 'Your order has been confirmed.',
  },
  {
    status: 'processing',
    title: 'Processing',
    description: 'Your items are being prepared.',
  },
  {
    status: 'shipped',
    title: 'Shipped',
    description: 'Your package is on its way.',
  },
  {
    status: 'delivered',
    title: 'Delivered',
    description: 'Your package has been delivered.',
  },
];

const statusOrder: OrderStatusType[] = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatPrice(price: number) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    data: order,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useOrder(id);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#A3FF12" />
        <Text className="mt-3 text-xs text-nova-muted">
          Loading order details...
        </Text>
      </SafeAreaView>
    );
  }

  if (isError || !order) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-8">
        <Ionicons
          name="alert-circle-outline"
          size={42}
          color="#85867F"
        />

        <Text className="mt-4 text-lg font-extrabold text-nova-ink">
          Order not found
        </Text>

        <Text className="mt-2 text-center text-xs text-nova-muted">
          We couldn't load this order. Please try again.
        </Text>

        <Pressable
          onPress={() => refetch()}
          className="mt-5 rounded-xl bg-[#A3FF12] px-6 py-3"
        >
          <Text className="text-xs font-extrabold text-nova-ink">
            Try again
          </Text>
        </Pressable>

        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-xs font-bold text-nova-muted">
            Go back
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const currentStep = statusOrder.indexOf(order.status);
  const isCancelled = order.status === 'cancelled';

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      className="flex-1 bg-white"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 35,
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

            <Text className="text-[20px] font-extrabold text-nova-ink">
              Order Details
            </Text>
          </View>

          <Pressable
            onPress={() => refetch()}
            disabled={isRefetching}
            className="h-9 w-9 items-center justify-center rounded-full bg-[#F2F2EE]"
          >
            <Ionicons name="refresh" size={17} color="#171815" />
          </Pressable>
        </View>

        {/* Order Overview */}
        <View className="mb-5 mt-4 rounded-2xl bg-[#F2F2EE] p-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-[10px] font-extrabold tracking-[1.5px] text-nova-muted">
              ORDER INFORMATION
            </Text>

            <OrderStatus status={order.status} />
          </View>

          <Text className="mt-3 text-[19px] font-black text-nova-ink">
            {order.order_number}
          </Text>

          <Text className="mt-1 text-xs text-nova-muted">
            Placed on {formatDate(order.created_at)}
          </Text>

          <View className="mt-4 h-px bg-[#DEDED8]" />

          <View className="mt-3 flex-row justify-between">
            <Text className="text-xs text-nova-muted">
              Total amount
            </Text>

            <Text className="text-[16px] font-black text-nova-ink">
              {formatPrice(order.total)}
            </Text>
          </View>
        </View>

        {/* Tracking */}
        <View className="mb-6">
          <Text className="mb-4 text-[11px] font-extrabold tracking-[1.5px] text-nova-muted">
            ORDER TRACKING
          </Text>

          {isCancelled ? (
            <View className="rounded-xl bg-[#FEECEC] p-4">
              <View className="flex-row items-center gap-2">
                <Ionicons
                  name="close-circle"
                  size={20}
                  color="#DC2626"
                />
                <Text className="text-sm font-extrabold text-[#DC2626]">
                  Order cancelled
                </Text>
              </View>

              <Text className="mt-2 text-xs text-[#9B3333]">
                This order is no longer being processed.
              </Text>
            </View>
          ) : (
            <View className="rounded-xl border border-[#EAEAE5] p-4">
              {trackingSteps.map((step, index) => {
                const completed = currentStep >= index;
                const isLast = index === trackingSteps.length - 1;

                return (
                  <View key={step.status} className="flex-row">
                    <View className="mr-3 items-center">
                      <View
                        className={`h-7 w-7 items-center justify-center rounded-full ${
                          completed
                            ? 'bg-[#A3FF12]'
                            : 'bg-[#F0F0EC]'
                        }`}
                      >
                        <Ionicons
                          name={
                            completed
                              ? 'checkmark'
                              : 'ellipse-outline'
                          }
                          size={14}
                          color={completed ? '#171815' : '#A0A098'}
                        />
                      </View>

                      {!isLast && (
                        <View
                          className={`my-1 h-9 w-[2px] ${
                            completed && currentStep > index
                              ? 'bg-[#A3FF12]'
                              : 'bg-[#E8E8E3]'
                          }`}
                        />
                      )}
                    </View>

                    <View className="flex-1 pb-5">
                      <Text
                        className={`text-xs font-extrabold ${
                          completed
                            ? 'text-nova-ink'
                            : 'text-nova-muted'
                        }`}
                      >
                        {step.title}
                      </Text>

                      <Text className="mt-1 text-[10px] text-nova-muted">
                        {step.description}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* Products */}
        <View className="mb-6">
          <Text className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-nova-muted">
            ORDER ITEMS ({order.items.length})
          </Text>

          <View className="gap-3">
            {order.items.map((item) => (
              <View
                key={item.id}
                className="flex-row rounded-xl border border-[#EAEAE5] p-3"
              >
                {item.product_image ? (
                  <Image
                    source={{ uri: item.product_image }}
                    className="h-[85px] w-[75px] rounded-lg bg-[#F2F2EE]"
                    resizeMode="cover"
                  />
                ) : (
                  <View className="h-[85px] w-[75px] items-center justify-center rounded-lg bg-[#F2F2EE]">
                    <Ionicons
                      name="image-outline"
                      size={22}
                      color="#85867F"
                    />
                  </View>
                )}

                <View className="ml-3 flex-1 justify-center">
                  <Text className="text-xs font-extrabold text-nova-ink">
                    {item.product_name}
                  </Text>

                  {item.size && (
                    <Text className="mt-1 text-[10px] text-nova-muted">
                      Size: {item.size}
                    </Text>
                  )}

                  <Text className="mt-1 text-[10px] text-nova-muted">
                    Quantity: {item.quantity}
                  </Text>

                  <Text className="mt-2 text-sm font-black text-nova-ink">
                    {formatPrice(item.price * item.quantity)}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Price Summary */}
        <View className="mb-6 rounded-xl bg-[#F2F2EE] p-4">
          <Text className="mb-4 text-[11px] font-extrabold tracking-[1.5px] text-nova-muted">
            PRICE DETAILS
          </Text>

          <View className="gap-3">
            <View className="flex-row justify-between">
              <Text className="text-xs text-nova-muted">Subtotal</Text>
              <Text className="text-xs font-bold text-nova-ink">
                {formatPrice(order.subtotal)}
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-xs text-nova-muted">Shipping</Text>
              <Text className="text-xs font-bold text-nova-ink">
                {formatPrice(order.shipping_fee)}
              </Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-xs text-nova-muted">Tax</Text>
              <Text className="text-xs font-bold text-nova-ink">
                {formatPrice(order.tax)}
              </Text>
            </View>

            <View className="h-px bg-[#DEDED8]" />

            <View className="flex-row justify-between">
              <Text className="text-sm font-extrabold text-nova-ink">
                Total
              </Text>
              <Text className="text-base font-black text-nova-ink">
                {formatPrice(order.total)}
              </Text>
            </View>
          </View>
        </View>

        {/* Delivery Address */}
        <View className="mb-6">
          <Text className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-nova-muted">
            DELIVERY ADDRESS
          </Text>

          <View className="rounded-xl border border-[#EAEAE5] p-4">
            <View className="flex-row items-center gap-2">
              <Ionicons
                name="location-outline"
                size={18}
                color="#171815"
              />
              <Text className="text-xs font-extrabold text-nova-ink">
                {order.delivery_name}
              </Text>
            </View>

            <Text className="mt-2 text-xs leading-5 text-nova-muted">
              {order.delivery_address}
              {'\n'}
              {order.delivery_city}, {order.delivery_state}
              {'\n'}
              PIN: {order.delivery_pincode}
            </Text>

            <Text className="mt-2 text-xs text-nova-ink">
              Phone: {order.delivery_phone}
            </Text>
          </View>
        </View>

        {/* Payment Information */}
        <View className="mb-6">
          <Text className="mb-3 text-[11px] font-extrabold tracking-[1.5px] text-nova-muted">
            PAYMENT INFORMATION
          </Text>

          <View className="rounded-xl border border-[#EAEAE5] p-4">
            <View className="flex-row justify-between">
              <Text className="text-xs text-nova-muted">
                Payment method
              </Text>
              <Text className="text-xs font-bold uppercase text-nova-ink">
                {order.payment_method === 'cod'
                  ? 'Cash on Delivery'
                  : order.payment_method === 'upi'
                    ? 'UPI'
                    : 'Card'}
              </Text>
            </View>

            <View className="mt-3 flex-row justify-between">
              <Text className="text-xs text-nova-muted">
                Payment status
              </Text>
              <Text className="text-xs font-bold capitalize text-nova-ink">
                {order.payment_status}
              </Text>
            </View>
          </View>
        </View>

        {/* Invoice placeholder */}
        <Pressable
          disabled
          className="h-12 flex-row items-center justify-center gap-2 rounded-xl border border-[#E8E8E3] opacity-50"
        >
          <Ionicons
            name="document-text-outline"
            size={17}
            color="#171815"
          />
          <Text className="text-xs font-extrabold text-nova-ink">
            Invoice coming next
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
