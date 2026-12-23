
import { FlatList, View } from 'react-native';

import type { WishlistItem } from '../types/wishlist.types';
import WishlistCard from './WishlistCard';

type Props = {
  items: WishlistItem[];
  onRemove: (productId: string) => void;
};

export default function WishlistGrid({ items, onRemove }: Props) {
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      numColumns={2}
      scrollEnabled={false}
      columnWrapperClassName="gap-3"
      contentContainerClassName="gap-4 px-5 pt-4 pb-3"
      renderItem={({ item }) => (
        <View className="flex-1">
          <WishlistCard item={item} onRemove={onRemove} />
        </View>
      )}
    />
  );
}
