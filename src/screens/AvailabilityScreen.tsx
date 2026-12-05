import { useState } from 'react';
import { useTheme } from '../theme';
import { Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Back from '../../assets/figma/icon-back.svg';
import { AppText } from '../components/AppText';
import { PhoneScreen } from '../components/PhoneScreen';
import { SignInGate } from '../components/SignInGate';
import { toast } from '../components/Toast';
import { saveSettings, useCheza } from '../api/session';

export function AvailabilityScreen() {
const theme = useTheme();
    const account = useCheza();
  const saved = account.user?.settings?.availability ?? '';
  const [value, setValue] = useState(saved);

  if (!account.ready) return <PhoneScreen><View /></PhoneScreen>;
  if (!account.token) {
    return <SignInGate title="Sign in to set availability" body="Your playing times are saved on your account." />;
  }

  return (
    <PhoneScreen>
      <View style={{ flex: 1, paddingTop: 72, paddingHorizontal: 20, gap: 16 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={32} weight="semibold" color={theme.text}>
          Availability
        </AppText>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Weeknights after 6"
          placeholderTextColor={theme.textTertiary}
          style={{ color: theme.text, fontSize: 16, borderBottomWidth: 1, borderColor: theme.border, paddingVertical: 12 }}
        />
        <Pressable
          onPress={() => {
            void saveSettings({ availability: value }).then(
              () => {
                toast('Saved');
                router.back();
              },
              (error: unknown) => {
                setValue(saved);
                toast(error instanceof Error ? error.message : 'Could not save', 'bad');
              },
            );
          }}
        >
          <AppText size={16} weight="semibold" color={theme.link}>
            Save
          </AppText>
        </Pressable>
      </View>
    </PhoneScreen>
  );
}
