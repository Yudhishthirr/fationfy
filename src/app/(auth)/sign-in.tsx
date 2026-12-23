import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSupabaseClient } from '@/lib/supabase';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignIn = async () => {
    if (isSubmitting) return;
    Keyboard.dismiss();

    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError('Add your Supabase URL and publishable key to the project .env file, then restart Expo.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.replace('/(tabs)');
    } catch {
      setError('Could not connect to Supabase. Check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-nova-paper" edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <View pointerEvents="none" className="absolute -right-[92px] -top-[95px] h-[250px] w-[250px] rounded-full bg-[#E8F9CE]" />
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow px-[26px] pb-5"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="h-[58px] flex-row items-center justify-between">
            <Link href="/(auth)/welcome" asChild>
              <Pressable accessibilityLabel="Back to welcome" className="h-[42px] w-[42px] items-center justify-center rounded-[15px] bg-[#E9EBE7]">
                <Text className="-mt-[3px] text-[32px] leading-[35px] text-nova-ink">‹</Text>
              </Pressable>
            </Link>
            <Text className="text-[21px] font-black tracking-[-1.4px] text-nova-ink">
              NOVA<Text className="text-[#79C900]">.</Text>
            </Text>
            <View className="w-[42px]" />
          </View>

          <View className="mt-12">
            <View className="mb-[17px] flex-row items-center gap-2">
              <View className="h-[7px] w-[7px] rounded-full bg-[#83D600]" />
              <Text className="text-[10px] font-extrabold tracking-[1.5px] text-[#60645C]">
                GOOD TO HAVE YOU BACK
              </Text>
            </View>
            <Text className="text-[48px] font-black leading-[49px] tracking-[-2.2px] text-nova-ink">
              Welcome{'\n'}back<Text className="text-[#83D600]">.</Text>
            </Text>
            <Text className="mt-[13px] text-sm text-nova-muted">Your next favorite fit is waiting.</Text>
          </View>

          <View className="mt-[38px]">
            <View className="mb-[9px] flex-row items-center justify-between">
              <Text className="text-[10px] font-extrabold tracking-[1.1px] text-[#363832]">EMAIL ADDRESS</Text>
            </View>
            <View className="min-h-[58px] flex-row items-center gap-3 rounded-[15px] border border-[#E2E4DF] bg-white px-[15px]">
              <Text className="w-[19px] text-center text-lg font-bold text-[#70746B]">@</Text>
              <TextInput
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  setError('');
                }}
                className="flex-1 py-[14px] text-sm text-[#171815]"
                placeholder="you@example.com"
                placeholderTextColor="#A3A69F"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                returnKeyType="next"
                accessibilityLabel="Email address"
              />
            </View>

            <View className="mb-[9px] mt-[22px] flex-row items-center justify-between">
              <Text className="text-[10px] font-extrabold tracking-[1.1px] text-[#363832]">PASSWORD</Text>
              <Pressable
                onPress={() => Alert.alert('Password reset', 'Password reset is not available yet. Contact support if you need help accessing your account.')}
                hitSlop={8}
              >
                <Text className="text-[11px] font-bold text-[#50534C]">Forgot password?</Text>
              </Pressable>
            </View>
            <View className="min-h-[58px] flex-row items-center gap-3 rounded-[15px] border border-[#E2E4DF] bg-white px-[15px]">
              <Text className="w-[19px] text-center text-[22px] text-[#70746B]">⌑</Text>
              <TextInput
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setError('');
                }}
                className="flex-1 py-[14px] text-sm text-[#171815]"
                placeholder="Enter your password"
                placeholderTextColor="#A3A69F"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="current-password"
                returnKeyType="done"
                onSubmitEditing={handleSignIn}
                accessibilityLabel="Password"
              />
              <Pressable
                onPress={() => setShowPassword((visible) => !visible)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
              >
                <Text className="py-1.5 text-[9px] font-extrabold tracking-[0.7px] text-[#74776F]">
                  {showPassword ? 'HIDE' : 'SHOW'}
                </Text>
              </Pressable>
            </View>

            {error ? <Text accessibilityRole="alert" className="mt-2.5 text-xs leading-[17px] text-[#B3261E]">{error}</Text> : null}

            <Pressable
              onPress={handleSignIn}
              disabled={isSubmitting}
              className={`mt-[26px] h-[58px] flex-row items-center justify-between rounded-[17px] px-5 ${isSubmitting ? 'bg-[#C5E99A]' : 'bg-nova-lime'}`}
              accessibilityRole="button"
              accessibilityState={{ disabled: isSubmitting, busy: isSubmitting }}
            >
              <Text className="text-[15px] font-extrabold text-[#101110]">{isSubmitting ? 'Signing in…' : 'Sign in'}</Text>
              <Text className="text-[25px] leading-7 text-[#101110]">{isSubmitting ? '· · ·' : '→'}</Text>
            </Pressable>

            <View className="mt-[19px] flex-row items-center justify-center gap-[7px]">
              <Text className="text-[13px] text-[#7FC900]">✦</Text>
              <Text className="text-[11px] text-[#777A72]">Your style space, just for you.</Text>
            </View>
          </View>

          <View className="mt-auto flex-row items-center justify-center gap-[5px] pt-[34px]">
            <Text className="text-xs text-[#74776F]">New to NOVA?</Text>
            <Link href="/(auth)/sign-up" asChild>
              <Text accessibilityRole="link" className="text-xs font-extrabold text-[#161714] underline decoration-[#8AD904]">
                Create account
              </Text>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
