import { Text, View } from 'react-native';
import type { OrderStatus as OrderStatusType } from '../types/order.types';

type Props = {
  status: OrderStatusType;
};

const statusConfig: Record<
  OrderStatusType,
  { label: string; background: string; color: string }
> = {
  pending: {
    label: 'Pending',
    background: '#FFF4D6',
    color: '#9A6700',
  },
  confirmed: {
    label: 'Confirmed',
    background: '#E8F1FF',
    color: '#2563EB',
  },
  processing: {
    label: 'Processing',
    background: '#F0EAFE',
    color: '#7C3AED',
  },
  shipped: {
    label: 'Shipped',
    background: '#E0F2FE',
    color: '#0369A1',
  },
  delivered: {
    label: 'Delivered',
    background: '#E7F8EC',
    color: '#15803D',
  },
  cancelled: {
    label: 'Cancelled',
    background: '#FEECEC',
    color: '#DC2626',
  },
};

export default function OrderStatus({ status }: Props) {
  const config = statusConfig[status];

  return (
    <View
      className="self-start rounded-full px-3 py-1.5"
      style={{ backgroundColor: config.background }}
    >
      <Text
        className="text-[10px] font-bold"
        style={{ color: config.color }}
      >
        {config.label}
      </Text>
    </View>
  );
}