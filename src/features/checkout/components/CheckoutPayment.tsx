import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

export type PaymentMethod = 'card' | 'upi' | 'cod';

type Props = {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
};

const paymentOptions: {
  id: PaymentMethod;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    id: 'card',
    title: 'Credit / Debit Card',
    description: 'Pay securely using your card',
    icon: 'card-outline',
  },
  {
    id: 'upi',
    title: 'UPI',
    description: 'Google Pay, PhonePe, Paytm',
    icon: 'phone-portrait-outline',
  },
  {
    id: 'cod',
    title: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: 'cash-outline',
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

      <View className="gap-3">
        {paymentOptions.map((option) => {
          const isSelected = selected === option.id;

          return (
            <Pressable
              key={option.id}
              onPress={() => onSelect(option.id)}
              className={`flex-row items-center rounded-xl border p-3 ${
                isSelected
                  ? 'border-[#A3FF12] bg-[#F7FFE9]'
                  : 'border-[#E8E8E3] bg-white'
              }`}
            >
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-lg bg-[#F2F2EE]">
                <Ionicons
                  name={option.icon}
                  size={19}
                  color="#171815"
                />
              </View>

              <View className="flex-1">
                <Text className="text-[12px] font-extrabold text-nova-ink">
                  {option.title}
                </Text>

                <Text className="mt-1 text-[10px] text-nova-muted">
                  {option.description}
                </Text>
              </View>

              <Ionicons
                name={
                  isSelected
                    ? 'radio-button-on'
                    : 'radio-button-off'
                }
                size={20}
                color={isSelected ? '#171815' : '#85867F'}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}