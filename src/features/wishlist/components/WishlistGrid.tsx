
import { View } from 'react-native';

import type { WishlistItem } from '../types/wishlist.types';
import WishlistCard from './WishlistCard';

type Props = {
  items: WishlistItem[];
  onRemove: (productId: string) => void;
  isRemoving?: boolean;
};

export default function WishlistGrid({
  items,
  onRemove,
  isRemoving = false,
}: Props) {
  return (
    <View className="gap-4">
      {items.map((item) => (
        <View key={item.id}>
          <WishlistCard
            item={item}
            onRemove={onRemove}
            isRemoving={isRemoving}
          />
        </View>
      ))}
    </View>
  );
}
