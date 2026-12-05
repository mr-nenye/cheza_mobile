import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { router } from 'expo-router';
import { AppText } from './AppText';
import { Button } from './Button';
import { PhoneScreen } from './PhoneScreen';

export function SignInGate({ title, body }: { title: string; body: string }) {
const theme = useTheme();
    return (
    <PhoneScreen>
      <View style={styles.column}>
        <AppText size={32} weight="semibold" leading={38} tracking={-0.6} color={theme.text}>
          {title}
        </AppText>
        <AppText size={16} leading={24} color={theme.textSecondary}>
          {body}
        </AppText>
        <View style={styles.actions}>
          <Button label="Log in" onPress={() => router.push('/login')} />
          <Button label="Sign up" Variant="Dark" onPress={() => router.push('/sign-up')} />
        </View>
      </View>
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  column: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  actions: { gap: 12, marginTop: 8 },
});
