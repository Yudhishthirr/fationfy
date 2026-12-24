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

import OrderCard from '@/features/orders/components/OrderCard';
import { useOrders } from '@/features/orders/hooks/useOrders';

export default function OrdersScreen() {
  const {
    data: orders = [],
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useOrders();

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center gap-3 px-5 py-4">
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full bg-[#F2F2EE]"
        >
          <Ionicons name="arrow-back" size={20} color="#171815" />
        </Pressable>

        <View>
          <Text className="text-[21px] font-extrabold text-nova-ink">
            My Orders
          </Text>
          <Text className="mt-0.5 text-[11px] text-nova-muted">
            Your purchases, all in one place
          </Text>
        </View>
      </View>

      {/* Content */}
      {isLoading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#A3FF12" />
          <Text className="mt-3 text-xs text-nova-muted">
            Loading your orders...
          </Text>
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center px-8">
          <Ionicons
            name="cloud-offline-outline"
            size={40}
            color="#85867F"
          />

          <Text className="mt-3 text-base font-bold text-nova-ink">
            Couldn't load orders
          </Text>

          <Text className="mt-1 text-center text-xs text-nova-muted">
            Please check your connection and try again.
          </Text>

          <Pressable
            onPress={() => refetch()}
            className="mt-5 rounded-xl bg-[#A3FF12] px-6 py-3"
          >
            <Text className="text-xs font-extrabold text-nova-ink">
              Try again
            </Text>
          </Pressable>
        </View>
      ) : orders.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#F2F2EE]">
            <Ionicons
              name="bag-handle-outline"
              size={34}
              color="#85867F"
            />
          </View>

          <Text className="mt-5 text-xl font-black text-nova-ink">
            No orders yet
          </Text>

          <Text className="mt-2 text-center text-xs leading-5 text-nova-muted">
            Your orders will appear here once you make your first purchase.
          </Text>

          <Pressable
            onPress={() => router.back()}
            className="mt-6 rounded-xl bg-[#A3FF12] px-6 py-3"
          >
            <Text className="text-xs font-extrabold text-nova-ink">
              Start shopping
            </Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 30,
          }}
          refreshing={isRefetching}
        >
          <View className="mb-5 mt-3 flex-row items-center justify-between">
            <Text className="text-[11px] font-bold text-nova-muted">
              {orders.length} ORDER{orders.length !== 1 ? 'S' : ''}
            </Text>

            <Pressable
              onPress={() => refetch()}
              className="flex-row items-center gap-1"
            >
              <Ionicons name="refresh" size={14} color="#77786F" />
              <Text className="text-[10px] font-bold text-nova-muted">
                Refresh
              </Text>
            </Pressable>
          </View>

          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onPress={() =>
                router.push(`/order/${order.id}`)
              }
            />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}