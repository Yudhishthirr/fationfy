
import { Image } from 'expo-image';
import { Text, View } from 'react-native';

type Props = {
  imageUrl: string | null;
  productName: string;
};

export default function ProductGallery({
  imageUrl,
  productName,
}: Props) {
  return (
    <View className="relative mx-5 overflow-hidden rounded-[22px] bg-[#E8E8E3]">
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          contentFit="cover"
          transition={300}
          style={{
            width: '100%',
            height: 460,
          }}
          accessibilityLabel={productName}
        />
      ) : (
        <View className="h-[460px] items-center justify-center">
          <Text className="text-3xl font-black tracking-[-1px] text-[#A5A69F]">
            NOVA.
          </Text>

          <Text className="mt-2 text-xs text-[#A5A69F]">
            Image coming soon
          </Text>
        </View>
      )}

      {/* Image counter placeholder */}
      <View className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-2">
        <Text className="text-[10px] font-bold text-nova-ink">
          01 / 01
        </Text>
      </View>
    </View>
  );
}
