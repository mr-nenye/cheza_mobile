import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Apple from '../../assets/figma/logo-apple.svg';
import Google from '../../assets/figma/logo-google.svg';
import { AppText } from '../components/AppText';
import { AuthColumn } from '../components/AuthColumn';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { PasswordField } from '../components/PasswordField';
import { PhoneScreen } from '../components/PhoneScreen';
import { TextField } from '../components/TextField';
import { runRequest } from '../api/client';
import { continueWithApple, continueWithGoogle, login } from '../api/session';

export function LoginScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [shown, setShown] = useState(false);
  const [focus, setFocus] = useState<'email' | 'password' | null>('email');

  return (
    <PhoneScreen>
      <AuthColumn
        top={
          <View style={styles.top}>
            <IconButton onPress={() => router.back()} />
            <Pressable onPress={() => router.push('/map')}>
              <AppText size={15} weight="semibold" color={theme.textSoft}>
                Skip
              </AppText>
            </Pressable>
          </View>
        }
        footer={
          <View style={styles.actions}>
            <Button
              label="Log in"
              onPress={() => {
                void runRequest(() => login(email, password)).then((ok) => {
                  if (ok) router.replace('/map');
                });
              }}
            />
            <View style={styles.divider}>
              <View style={styles.line} />
              <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textTertiary}>
                OR
              </AppText>
              <View style={styles.line} />
            </View>
            <View style={styles.social}>
              {Platform.OS === 'android' ? null : (
                <Button
                  label="Apple"
                  icon={<Apple width={18} height={18} />}
                  Variant="Dark"
                  Size="Medium"
                  style={styles.half}
                  onPress={() => {
                    void runRequest(() => continueWithApple()).then((ok) => {
                      if (ok) router.replace('/map');
                    });
                  }}
                />
              )}
              <Button
                label="Google"
                icon={<Google width={18} height={18} />}
                Variant="Dark"
                Size="Medium"
                style={styles.half}
                onPress={() => {
                  void runRequest(() => continueWithGoogle()).then((ok) => {
                    if (ok) router.replace('/map');
                  });
                }}
              />
            </View>
          </View>
        }
      >
        <View style={styles.heading}>
          <AppText size={32} weight="semibold" leading={40} tracking={-0.8} color={theme.text}>
            Welcome back
          </AppText>
          <AppText size={16} leading={24} color={theme.textSecondary}>
            Log in to see your games and clubs.
          </AppText>
        </View>
        <View style={styles.fields}>
          <TextField
            label="Email"
            value={email}
            onChangeText={setEmail}
            State={focus === 'email' ? 'Focused' : 'Default'}
            onFocus={() => setFocus('email')}
            onBlur={() => setFocus(null)}
          />
          <PasswordField
            value={password}
            onChangeText={setPassword}
            Visibility={shown ? 'Shown' : 'Hidden'}
            onToggleVisibility={() => setShown((value) => !value)}
            State={focus === 'password' ? 'Focused' : 'Default'}
            onFocus={() => setFocus('password')}
            onBlur={() => setFocus(null)}
          />
          <Pressable onPress={() => router.push('/reset')}>
            <AppText size={14} weight="medium" leading={20} color={theme.link}>
              Forgot password?
            </AppText>
          </Pressable>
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
  heading: {
    gap: 8,
  },
  fields: {
    gap: 16,
  },
  actions: {
    gap: 16,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: theme.surfaceMuted,
  },
  social: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
});
}
