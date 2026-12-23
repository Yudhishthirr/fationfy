
import { Pressable, ScrollView, Text } from 'react-native';

import type { WishlistFilter } from '../types/wishlist.types';

type Props = {
  selectedFilter: WishlistFilter;
  onSelect: (filter: WishlistFilter) => void;
};

const filters: { label: string; value: WishlistFilter }[] = [
  { label: 'All items', value: 'all' },
  { label: 'Clothing', value: 'clothing' },
  { label: 'Shoes', value: 'shoes' },
];

export default function WishlistFilters({
  selectedFilter,
  onSelect,
}: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-2 px-5"
      className="mt-4"
    >
      {filters.map((filter) => {
        const active = selectedFilter === filter.value;

        return (
          <Pressable
            key={filter.value}
            onPress={() => onSelect(filter.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            className={`rounded-full px-4 py-[9px] ${
              active ? 'bg-[#A3FF12]' : 'bg-[#F0F0EB]'
            }`}
          >
            <Text
              className={`text-[10px] font-extrabold ${
                active ? 'text-[#171815]' : 'text-[#777970]'
              }`}
            >
              {filter.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
