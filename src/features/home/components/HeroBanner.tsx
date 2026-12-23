
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  Text,
  View,
  useWindowDimensions,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import type { Banner } from '@/features/banners/types/banner.types';

type Props = {
  banners: Banner[];
};

const AUTO_SLIDE_INTERVAL = 3000;

const fallbackBanner: Banner = {
  id: 'fallback',
  title: 'AFTERHOURS',
  eyebrow: 'DROP 04 / LIVE NOW',
  subtitle: 'Made for wherever the night goes.',
  actionLabel: 'Shop the drop',
};

export default function HeroBanner({ banners }: Props) {
  const { width: screenWidth } = useWindowDimensions();

  const flatListRef = useRef<FlatList<Banner>>(null);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const data = banners.length > 0 ? banners : [fallbackBanner];

  const slideWidth = containerWidth || screenWidth;

  const handleScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / slideWidth);

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
  };

  // Automatically slide banners
  useEffect(() => {
    if (data.length <= 1 || !containerWidth) return;

    const interval = setInterval(() => {
      const nextIndex =
        (activeIndexRef.current + 1) % data.length;

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      flatListRef.current?.scrollToOffset({
        offset: nextIndex * slideWidth,
        animated: true,
      });
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, [data.length, slideWidth, containerWidth]);

  // Reset carousel when banners change
  useEffect(() => {
    activeIndexRef.current = 0;
    setActiveIndex(0);
    flatListRef.current?.scrollToOffset({
      offset: 0,
      animated: false,
    });
  }, [banners]);

  const renderBanner = ({ item: banner }: { item: Banner }) => (
    <View
      style={{ width: slideWidth }}
      className="overflow-hidden rounded-[21px] bg-[#171815]"
    >
      {banner.imageUrl ? (
        <Image
          source={{ uri: banner.imageUrl }}
          contentFit="cover"
          transition={250}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
          }}
          accessibilityLabel={banner.title}
        />
      ) : null}

      <View
        pointerEvents="none"
        className="absolute inset-0 bg-black/45"
      />

      <View className="min-h-[218px] justify-end p-[17px]">
        <Text className="text-[9px] font-extrabold tracking-[1.3px] text-nova-lime">
          {banner.eyebrow ?? 'DROP 04 / LIVE NOW'}
        </Text>

        <Text className="mt-2 text-[31px] font-black leading-[33px] tracking-[-1.4px] text-white">
          {banner.title}
        </Text>

        <Text className="mt-1 max-w-[230px] text-[11px] text-white/80">
          {banner.subtitle ?? 'Made for wherever the night goes.'}
        </Text>

        <Pressable
          onPress={() => {
            if (banner.productId) {
              router.push(`/product/${banner.productId}`);
            }
          }}
          className="mt-4 self-start rounded-full bg-nova-lime px-4 py-[9px]"
          accessibilityRole="button"
        >
          <Text className="text-[10px] font-extrabold text-nova-ink">
            {banner.actionLabel ?? 'Shop the drop'}
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View
      className="mt-5"
      onLayout={(event) => {
        setContainerWidth(event.nativeEvent.layout.width);
      }}
    >
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderBanner}
        keyExtractor={(item, index) =>
          item.id?.toString() ?? index.toString()
        }
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onMomentumScrollEnd={handleScrollEnd}
        getItemLayout={(_, index) => ({
          length: slideWidth,
          offset: slideWidth * index,
          index,
        })}
      />

      {data.length > 1 && (
        <View className="mt-3 flex-row items-center justify-center gap-[6px]">
          {data.map((_, index) => (
            <Pressable
              key={index}
              onPress={() => {
                activeIndexRef.current = index;
                setActiveIndex(index);

                flatListRef.current?.scrollToOffset({
                  offset: index * slideWidth,
                  animated: true,
                });
              }}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={`Go to banner ${index + 1}`}
            >
              <View
                className={`h-[5px] rounded-full ${
                  activeIndex === index
                    ? 'w-[19px] bg-nova-lime'
                    : 'w-[5px] bg-neutral-300'
                }`}
              />
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
