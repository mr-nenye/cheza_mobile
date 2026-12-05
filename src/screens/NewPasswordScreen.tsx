import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Alert, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { TextField } from '../components/TextField';
import { AuthColumn } from '../components/AuthColumn';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { PasswordField } from '../components/PasswordField';
import { PhoneScreen } from '../components/PhoneScreen';
import { passwordMeter, StepSkip } from './SignUpScreen';
import { runRequest } from '../api/client';
import { resetPassword } from '../api/session';
import { MeterBars } from '../components/motion';
import { colors } from '../tokens';

export function NewPasswordScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [focus, setFocus] = useState<'password' | 'confirm' | null>(null);
  const meter = passwordMeter(password);

  return (
    <PhoneScreen>
      <AuthColumn
        top={
          <View style={styles.top}>
            <IconButton onPress={() => router.back()} />
            <StepSkip step="Step 1 of 2" />
          </View>
        }
        footer={
          <View style={styles.actions}>
            <AppText size={12} leading={16} color={theme.textTertiary} align="center">
              By continuing, you agree to the{' '}
              <AppText size={12} leading={16} color={theme.link} onPress={() => router.push('/terms')}>Terms</AppText>
              {' and '}
              <AppText size={12} leading={16} color={theme.link} onPress={() => router.push('/privacy')}>Privacy Policy</AppText>.
            </AppText>
            <Button
              label="Save new password"
              onPress={() => {
                if (password !== confirm) {
                  Alert.alert('Cheza', 'The two passwords do not match');
                  return;
                }
                void runRequest(() => resetPassword(password, code.trim())).then((ok) => {
                  if (ok) router.push('/login');
                });
              }}
            />
          </View>
        }
      >
        <View style={styles.heading}>
          <AppText size={32} weight="semibold" leading={40} tracking={-0.8} color={theme.text}>
            Create new password
          </AppText>
          <AppText size={16} leading={24} color={theme.textSecondary}>
            Choose a new password, then log in with it.
          </AppText>
        </View>
        <View style={styles.fields}>
          <TextField label="Reset code" value={code} onChangeText={setCode} />
          <View style={styles.passwordBlock}>
            <PasswordField
              label="New Password"
              value={password}
              onChangeText={setPassword}
              Visibility={showPassword ? 'Shown' : 'Hidden'}
              onToggleVisibility={() => setShowPassword((value) => !value)}
              State={focus === 'password' ? 'Focused' : 'Default'}
              onFocus={() => setFocus('password')}
            />
            <MeterBars filled={meter.filled} color={meter.filled >= 3 ? colors['Green/green-500'] : colors['Yellow/yellow-500']} />
            <AppText size={12} leading={16} color={theme.textSecondary}>
              {meter.label}
            </AppText>
          </View>
          <PasswordField
            label="Confirm New Password"
            value={confirm}
            onChangeText={setConfirm}
            Visibility={showConfirm ? 'Shown' : 'Hidden'}
            onToggleVisibility={() => setShowConfirm((value) => !value)}
            State={focus === 'confirm' ? 'Focused' : 'Default'}
            onFocus={() => setFocus('confirm')}
          />
        </View>
      </AuthColumn>
    </PhoneScreen>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: { gap: 8 },
  fields: { gap: 16 },
  passwordBlock: { gap: 6 },
  strength: { flexDirection: 'row', gap: 4, paddingTop: 4 },
  bar: { flex: 1, height: 4, borderRadius: 9999, backgroundColor: theme.border },
  actions: { gap: 16 },
});
}
