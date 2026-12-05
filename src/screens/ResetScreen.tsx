import { useState } from 'react';
import { useTheme } from '../theme';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { AuthColumn } from '../components/AuthColumn';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { PhoneScreen } from '../components/PhoneScreen';
import { TextField } from '../components/TextField';
import { runRequest } from '../api/client';
import { forgot } from '../api/session';
import { StyleSheet, View } from 'react-native';

export function ResetScreen() {
const theme = useTheme();
    const [email, setEmail] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <PhoneScreen>
      <AuthColumn
        top={<IconButton onPress={() => router.back()} />}
        footer={
          <Button
            label="Send reset link"
            onPress={() => {
              void runRequest(() => forgot(email)).then((ok) => {
                if (ok) router.push('/reset-sent');
              });
            }}
          />
        }
      >
        <View style={styles.heading}>
          <AppText size={32} weight="semibold" leading={40} tracking={-0.8} color={theme.text}>
            Reset password
          </AppText>
          <AppText size={16} leading={24} color={theme.textSecondary}>
            We'll email you a link to set a new one.
          </AppText>
        </View>
        <TextField
          label="Email"
          value={email}
          onChangeText={setEmail}
          State={focused ? 'Focused' : 'Default'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </AuthColumn>
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  heading: { gap: 8 },
});
