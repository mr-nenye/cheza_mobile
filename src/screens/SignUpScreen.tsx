import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { AuthColumn } from '../components/AuthColumn';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { PasswordField } from '../components/PasswordField';
import { PhoneScreen } from '../components/PhoneScreen';
import { TextField } from '../components/TextField';
import { runRequest } from '../api/client';
import { signup } from '../api/session';
import { MeterBars } from '../components/motion';
import { colors } from '../tokens';

export function passwordMeter(value: string) {
  const longEnough = value.length >= 8;
  const hasNumber = /\d/.test(value);
  const filled = value.length === 0 ? 0 : !longEnough ? 1 : !hasNumber ? 2 : value.length >= 12 ? 4 : 3;
  const label = filled >= 3
    ? 'Strong password.'
    : filled === 2
      ? 'Add a number.'
      : 'Use 8 or more characters with a number.';
  return { filled, label };
}

function Strength({ filled }: { filled: number }) {
  const color = filled >= 3 ? colors['Green/green-500'] : colors['Yellow/yellow-500'];
  return <MeterBars filled={filled} color={color} />;
}

function Legal() {
const theme = useTheme();
    return (
    <AppText size={12} leading={16} color={theme.textTertiary} align="center">
      By continuing, you agree to the{' '}
      <AppText size={12} leading={16} color={theme.link} onPress={() => router.push('/terms')}>
        Terms
      </AppText>
      {' and '}
      <AppText size={12} leading={16} color={theme.link} onPress={() => router.push('/privacy')}>
        Privacy Policy
      </AppText>
      .
    </AppText>
  );
}

export function StepSkip({ step }: { step: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.step}>
      <AppText size={14} weight="medium" color={theme.textSecondary}>
        {step}
      </AppText>
      <Pressable onPress={() => router.push('/map')}>
        <AppText size={15} weight="semibold" color={theme.textSoft}>
          Skip
        </AppText>
      </Pressable>
    </View>
  );
}

export function SignUpScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focus, setFocus] = useState<'name' | 'email' | 'password' | null>(null);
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
            <Legal />
            <Button
              label="Continue"
              onPress={() => {
                void runRequest(() => signup(name, email, password)).then((ok) => {
                  if (ok) router.push('/verify');
                });
              }}
            />
          </View>
        }
      >
        <View style={styles.heading}>
          <AppText size={32} weight="semibold" leading={40} tracking={-0.8} color={theme.text}>
            Create your account
          </AppText>
          <AppText size={16} leading={24} color={theme.textSecondary}>
            Host a game, join a club, and keep your week in one place.
          </AppText>
        </View>
        <View style={styles.fields}>
          <TextField label="Full name" value={name} onChangeText={setName} State={focus === 'name' ? 'Focused' : 'Default'} onFocus={() => setFocus('name')} />
          <TextField label="Email" value={email} onChangeText={setEmail} State={focus === 'email' ? 'Focused' : 'Default'} onFocus={() => setFocus('email')} />
          <View style={styles.passwordBlock}>
            <PasswordField
              value={password}
              onChangeText={setPassword}
              Visibility={showPassword ? 'Shown' : 'Hidden'}
              onToggleVisibility={() => setShowPassword((value) => !value)}
              State={focus === 'password' ? 'Focused' : 'Default'}
              onFocus={() => setFocus('password')}
            />
            <Strength filled={meter.filled} />
            <AppText size={12} leading={16} color={theme.textSecondary}>
              {meter.label}
            </AppText>
          </View>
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
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  heading: { gap: 8 },
  fields: { gap: 16 },
  passwordBlock: { gap: 6 },
  strength: {
    flexDirection: 'row',
    gap: 4,
    paddingTop: 4,
  },
  bar: {
    flex: 1,
    height: 4,
    borderRadius: 9999,
    backgroundColor: theme.surfaceMuted,
  },
  actions: { gap: 16 },
});
}
