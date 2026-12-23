
import { Text, View } from 'react-native';

type Props = {
  count: number;
};

export default function WishlistTitle({ count }: Props) {
  return (
    <View className="mt-4 px-5">
      <Text className="text-[9px] font-extrabold tracking-[1.5px] text-nova-muted">
        NOVA / SAVED EDIT
      </Text>

      <Text className="mt-2 text-[35px] font-black leading-[40px] tracking-[-1.5px] text-nova-ink">
        Keepers
      </Text>

      <Text className="mt-1 text-[12px] text-nova-muted">
        {count} saved {count === 1 ? 'piece' : 'pieces'}
      </Text>
    </View>
  );
}
