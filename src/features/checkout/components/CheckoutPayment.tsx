
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

export type PaymentMethod = 'card' | 'upi' | 'cod';

type Props = {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
};

const methods = [
  {
    id: 'card' as const,
    title: 'Card (Visa)',
    subtitle: 'Credit or debit card',
    icon: 'card-outline' as const,
  },
  {
    id: 'upi' as const,
    title: 'UPI',
    subtitle: 'Google Pay, PhonePe, Paytm',
    icon: 'phone-portrait-outline' as const,
  },
  {
    id: 'cod' as const,
    title: 'Cash on delivery',
    subtitle: 'Pay when your order arrives',
    icon: 'cash-outline' as const,
  },
];

export default function CheckoutPayment({
  selected,
  onSelect,
}: Props) {
  return (
    <View className="mt-6">
      <Text className="mb-3 text-[10px] font-extrabold tracking-[1.5px] text-nova-muted">
        PAYMENT METHOD
      </Text>

      <View className="gap-2">
        {methods.map((method) => {
          const active = selected === method.id;

          return (
            <Pressable
              key={method.id}
              onPress={() => onSelect(method.id)}
              className={`flex-row items-center gap-3 rounded-xl border p-3 ${
                active
                  ? 'border-[#A3FF12] bg-[#F7FBEF]'
                  : 'border-transparent bg-[#F2F2EE]'
              }`}
            >
              <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
                <Ionicons
                  name={method.icon}
                  size={19}
                  color="#171815"
                />
              </View>

              <View className="flex-1">
                <Text className="text-[12px] font-extrabold text-nova-ink">
                  {method.title}
                </Text>

                <Text className="mt-1 text-[10px] text-nova-muted">
                  {method.subtitle}
                </Text>
              </View>

              <View
                className={`h-[19px] w-[19px] items-center justify-center rounded-full border ${
                  active
                    ? 'border-[#171815]'
                    : 'border-[#BDBDB5]'
                }`}
              >
                {active && (
                  <View className="h-[9px] w-[9px] rounded-full bg-[#171815]" />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
