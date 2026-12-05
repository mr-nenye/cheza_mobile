import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { router } from 'expo-router';
import Pattern from '../../assets/figma/link-sent-pattern.svg';
import Plane from '../../assets/figma/paper-plane.svg';
import { AppText } from '../components/AppText';
import { IconButton } from '../components/IconButton';
import { PhoneScreen } from '../components/PhoneScreen';
import { pendingEmail } from '../api/session';

export function ResetSentScreen() {
const theme = useTheme();
    const email = pendingEmail() || 'your email';
  return (
    <PhoneScreen>
      <View style={styles.pattern} pointerEvents="none">
        <Pattern width={626} height={626} />
      </View>
      <View style={styles.column}>
        <IconButton onPress={() => router.back()} />
        <View style={styles.confirm}>
          <Plane width={131.318} height={80} />
          <View style={styles.text}>
            <AppText size={24} weight="semibold" leading={32} tracking={-0.48} align="center" color={theme.text}>
              Link sent
            </AppText>
            <Pressable onPress={() => router.push('/new-password')}>
              <AppText size={16} leading={24} align="center" color={theme.textSecondary}>
                {`Check ${email} for a code to set a new password.`}
              </AppText>
            </Pressable>
          </View>
          <Pressable onPress={() => router.push('/reset')}>
            <AppText size={14} weight="semibold" color={theme.link}>
              Use a different email
            </AppText>
          </Pressable>
        </View>
      </View>
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  column: {
    height: 874,
    paddingTop: 62,
    paddingBottom: 44,
    paddingHorizontal: 24,
    gap: 28,
  },
  confirm: {
    flex: 1,
    alignItems: 'center',
    gap: 20,
    paddingBottom: 80,
    zIndex: 1,
  },
  text: {
    gap: 8,
    alignSelf: 'stretch',
  },
  pattern: {
    position: 'absolute',
    left: -112,
    top: -176,
    width: 626,
    height: 626,
  },
});
