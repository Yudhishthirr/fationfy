import { Pressable, ScrollView, Text } from 'react-native';
import type { Category } from '../types/home.types';

type Props = {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
};

export default function CategoryList({
  categories,
  selectedCategory,
  onSelectCategory,
}: Props) {
  const options = [
    { id: 'for-you', label: 'For you' },
    { id: 'new-in', label: 'New in' },
    ...categories,
  ];

  return (
    <ScrollView
      horizontal
      className="mt-4"
      contentContainerClassName="gap-2 pr-5"
      showsHorizontalScrollIndicator={false}
    >
      {options.map((category) => {
        const selected = selectedCategory === category.id;

        return (
          <Pressable
            key={category.id}
            onPress={() => onSelectCategory(category.id)}
            className={`rounded-full px-4 py-[9px] ${
              selected ? 'bg-nova-ink' : 'bg-white'
            }`}
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <Text
              className={`text-[11px] font-bold ${
                selected ? 'text-white' : 'text-nova-ink'
              }`}
            >
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}