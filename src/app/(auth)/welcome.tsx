import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90';

export default function WelcomeScreen() {
  return (
    <View className="flex-1 bg-[#151719]">
      <StatusBar style="light" />
      <Image
        source={{ uri: HERO_IMAGE }}
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
        contentFit="cover"
        contentPosition="center"
        accessibilityLabel="Editorial streetwear campaign portrait"
        transition={350}
      />
      <View pointerEvents="none" className="absolute inset-0 bg-black/10" />
      <View pointerEvents="none" className="absolute bottom-0 h-[62%] w-full bg-[rgba(8,10,9,0.88)]" />

      <SafeAreaView className="flex-1 justify-between px-[26px] pb-3 pt-2" edges={['top', 'bottom']}>
        <View className="flex-row items-center justify-between">
          <Text className="text-[27px] font-black leading-8 tracking-[-1.8px] text-white">
            NOVA<Text className="text-nova-lime">.</Text>
          </Text>
          <View className="flex-row items-center gap-[7px] rounded-full border border-white/25 bg-black/25 px-[11px] py-2">
            <View className="h-[6px] w-[6px] rounded-full bg-nova-lime" />
            <Text className="text-[9px] font-bold tracking-[1.1px] text-white">YOUR STYLE, REDEFINED</Text>
          </View>
        </View>

        <View className="pb-1">
          <View className="mb-[14px] flex-row items-center gap-[9px]">
            <View className="h-0.5 w-[23px] rounded-full bg-nova-lime" />
            <Text className="text-[10px] font-extrabold tracking-[1.7px] text-nova-lime">
              FASHION WITHOUT RULES
            </Text>
          </View>
          <Text className="text-[53px] font-black leading-[53px] tracking-[-2.7px] text-white">
            Dress like{'\n'}yourself<Text className="text-nova-lime">.</Text>
          </Text>
          <Text className="mt-4 text-base font-bold text-[#F0F1EF]">Fresh fits. Real life. Zero rules.</Text>
          <Text className="mb-6 mt-2 max-w-[310px] text-[13px] leading-[19px] text-white/70">
            Find your next favorite look, discover what’s trending, and make every fit your own.
          </Text>

          <Link href="/(auth)/sign-up" asChild>
            <Pressable accessibilityRole="button" className="h-[58px] flex-row items-center justify-between rounded-[18px] bg-nova-lime px-5">
              <Text className="text-base font-extrabold tracking-[-0.2px] text-[#101110]">Get started</Text>
              <Text className="text-[25px] font-semibold leading-7 text-[#101110]">→</Text>
            </Pressable>
          </Link>

          <View className="mt-[18px] flex-row items-center justify-center gap-1.5">
            <Text className="text-xs text-white/70">Already part of NOVA?</Text>
            <Link href="/(auth)/sign-in" asChild>
              <Text accessibilityRole="link" className="text-xs font-extrabold text-white underline decoration-nova-lime">
                Sign in
              </Text>
            </Link>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
