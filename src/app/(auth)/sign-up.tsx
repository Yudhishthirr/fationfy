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

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async () => {
    if (isSubmitting) return;
    Keyboard.dismiss();

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Complete all fields to create your account.');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setError('Use at least 8 characters for your password.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.');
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
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: { full_name: name.trim() },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (data.session) {
        router.replace('/(tabs)');
        return;
      }

      Alert.alert(
        'Check your email',
        'We sent you a confirmation link. Verify your email, then sign in to continue.',
        [{ text: 'Continue to sign in', onPress: () => router.replace('/(auth)/sign-in') }]
      );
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

          <View className="mt-8">
            <View className="mb-[17px] flex-row items-center gap-2">
              <View className="h-[7px] w-[7px] rounded-full bg-[#83D600]" />
              <Text className="text-[10px] font-extrabold tracking-[1.5px] text-[#60645C]">
                YOUR STYLE STARTS HERE
              </Text>
            </View>
            <Text className="text-[46px] font-black leading-[48px] tracking-[-2.2px] text-nova-ink">
              Make it{ '\n' } yours<Text className="text-[#83D600">.</Text>
            </Text>
            <Text className="mt-[13px] text-sm text-nova-muted">Create an account and find your next favorite fit.</Text>
          </View>

          <View className="mt-[30px]">
            <Text className="mb-[9px] text-[10px] font-extrabold tracking-[1.1px] text-[#363832]">YOUR NAME</Text>
            <View className="min-h-[56px] flex-row items-center gap-3 rounded-[15px] border border-[#E2E4DF] bg-white px-[15px]">
              <Text className="w-[19px] text-center text-base font-bold text-[#70746B]">✳</Text>
              <TextInput
                value={name}
                onChangeText={(value) => { setName(value); setError(''); }}
                className="flex-1 py-[14px] text-sm text-[#171815]"
                placeholder="How should we call you?"
                placeholderTextColor="#A3A69F"
                autoCapitalize="words"
                autoComplete="name"
                returnKeyType="next"
                accessibilityLabel="Your name"
              />
            </View>

            <Text className="mb-[9px] mt-[18px] text-[10px] font-extrabold tracking-[1.1px] text-[#363832]">EMAIL ADDRESS</Text>
            <View className="min-h-[56px] flex-row items-center gap-3 rounded-[15px] border border-[#E2E4DF] bg-white px-[15px]">
              <Text className="w-[19px] text-center text-lg font-bold text-[#70746B]">@</Text>
              <TextInput
                value={email}
                onChangeText={(value) => { setEmail(value); setError(''); }}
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

            <Text className="mb-[9px] mt-[18px] text-[10px] font-extrabold tracking-[1.1px] text-[#363832]">PASSWORD</Text>
            <View className="min-h-[56px] flex-row items-center gap-3 rounded-[15px] border border-[#E2E4DF] bg-white px-[15px]">
              <Text className="w-[19px] text-center text-[22px] text-[#70746B]">⌑</Text>
              <TextInput
                value={password}
                onChangeText={(value) => { setPassword(value); setError(''); }}
                className="flex-1 py-[14px] text-sm text-[#171815]"
                placeholder="At least 8 characters"
                placeholderTextColor="#A3A69F"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                returnKeyType="next"
                accessibilityLabel="Password"
              />
              <Pressable onPress={() => setShowPassword((visible) => !visible)} hitSlop={8} accessibilityRole="button" accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}>
                <Text className="py-1.5 text-[9px] font-extrabold tracking-[0.7px] text-[#74776F]">
                  {showPassword ? 'HIDE' : 'SHOW'}
                </Text>
              </Pressable>
            </View>

            <Text className="mb-[9px] mt-[18px] text-[10px] font-extrabold tracking-[1.1px] text-[#363832]">CONFIRM PASSWORD</Text>
            <View className="min-h-[56px] flex-row items-center gap-3 rounded-[15px] border border-[#E2E4DF] bg-white px-[15px]">
              <Text className="w-[19px] text-center text-[22px] text-[#70746B]">⌑</Text>
              <TextInput
                value={confirmPassword}
                onChangeText={(value) => { setConfirmPassword(value); setError(''); }}
                className="flex-1 py-[14px] text-sm text-[#171815]"
                placeholder="Enter your password again"
                placeholderTextColor="#A3A69F"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="new-password"
                returnKeyType="done"
                onSubmitEditing={handleSignUp}
                accessibilityLabel="Confirm password"
              />
            </View>

            {error ? <Text accessibilityRole="alert" className="mt-2.5 text-xs leading-[17px] text-[#B3261E]">{error}</Text> : null}

            <Pressable
              onPress={handleSignUp}
              disabled={isSubmitting}
              className={`mt-[23px] h-[58px] flex-row items-center justify-between rounded-[17px] px-5 ${isSubmitting ? 'bg-[#C5E99A]' : 'bg-nova-lime'}`}
              accessibilityRole="button"
              accessibilityState={{ disabled: isSubmitting, busy: isSubmitting }}
            >
              <Text className="text-[15px] font-extrabold text-[#101110]">{isSubmitting ? 'Creating account…' : 'Create account'}</Text>
              <Text className="text-[25px] leading-7 text-[#101110]">{isSubmitting ? '· · ·' : '→'}</Text>
            </Pressable>

            <View className="mt-[17px] flex-row items-center justify-center gap-[7px]">
              <Text className="text-[13px] text-[#7FC900]">✦</Text>
              <Text className="text-[11px] text-[#777A72]">Your style space, just for you.</Text>
            </View>
          </View>

          <View className="mt-auto flex-row items-center justify-center gap-[5px] pt-[28px]">
            <Text className="text-xs text-[#74776F]">Already part of NOVA?</Text>
            <Link href="/(auth)/sign-in" asChild>
              <Text accessibilityRole="link" className="text-xs font-extrabold text-[#161714] underline decoration-[#8AD904]">
                Sign in
              </Text>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
