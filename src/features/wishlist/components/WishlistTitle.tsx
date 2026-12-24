
import { Text, View } from 'react-native';

type Props = {
  itemCount: number;
};

export default function WishlistTitle({ itemCount }: Props) {
  return (
    <View className="mb-5 mt-3">
      <Text className="text-[10px] font-extrabold tracking-[2px] text-nova-muted">
        NOVA / SHOPPING BAG
      </Text>

      <Text className="mt-2 text-[34px] font-black tracking-tight text-nova-ink">
        In the bag
      </Text>

      <Text className="mt-1 text-sm text-nova-muted">
        {itemCount} {itemCount === 1 ? 'piece' : 'pieces'} ready to go
      </Text>
    </View>
  );
}
