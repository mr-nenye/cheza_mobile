import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { PhoneScreen } from '../components/PhoneScreen';
import { colors } from '../tokens';
import { runRequest } from '../api/client';
import { changePassword, useCheza } from '../api/session';


export function ChangePasswordScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const email = useCheza().user?.email ?? '';
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [signedOut, setSignedOut] = useState<number | null>(null);
  const longEnough = next.length >= 8;
  const hasNumber = /\d/.test(next);
  const different = next.length > 0 && next !== current;
  const ready = current.length > 0 && longEnough && hasNumber && different && confirm === next;

  if (signedOut != null) {
    const others =
      signedOut === 0
        ? 'You’re still logged in on this phone.'
        : `We signed you out of ${signedOut} other ${signedOut === 1 ? 'device' : 'devices'}.`;
    return (
      <PhoneScreen>
        <View style={styles.done}>
          <IconButton onPress={() => router.back()} />
          <AppText size={28} weight="semibold" leading={34} color={theme.text}>
            Change password
          </AppText>
          <AppText size={15} leading={22} color={theme.textSecondary}>
            You’ll stay logged in on this phone. Other devices will be signed out.
          </AppText>
          <View style={styles.center}>
            <AppText size={22} weight="semibold" color={theme.text} align="center">
              Password updated
            </AppText>
            <AppText size={15} leading={22} color={theme.textSecondary} align="center">
              {others}
              {email ? ` A confirmation stays with ${email}.` : ''}
            </AppText>
            <Button label="Back to settings" Variant="White" onPress={() => router.replace('/settings')} />
          </View>
        </View>
      </PhoneScreen>
    );
  }

  return (
    <PhoneScreen>
      <View style={styles.page}>
        <IconButton onPress={() => router.back()} />
        <AppText size={32} weight="semibold" leading={38} tracking={-0.6} color={theme.text}>
          Change password
        </AppText>
        <AppText size={15} leading={22} color={theme.textSecondary}>
          You’ll stay logged in on this phone. Other devices will be signed out.
        </AppText>
        <Label>CURRENT PASSWORD</Label>
        <TextInput
          value={current}
          onChangeText={setCurrent}
          secureTextEntry
          placeholder="Enter current password"
          placeholderTextColor={theme.textTertiary}
          style={styles.input}
        />
        <Pressable onPress={() => router.push('/reset')} style={styles.forgot}>
          <AppText size={13} weight="semibold" color={theme.textSecondary}>
            Forgot password?
          </AppText>
        </Pressable>
        <View style={styles.labelRow}>
          <Label>NEW PASSWORD</Label>
          <Pressable onPress={() => setShow((value) => !value)}>
            <AppText size={13} weight="semibold" color={theme.text}>
              {show ? 'Hide' : 'Show'}
            </AppText>
          </Pressable>
        </View>
        <TextInput
          value={next}
          onChangeText={setNext}
          secureTextEntry={!show}
          placeholder="At least 8 characters"
          placeholderTextColor={theme.textTertiary}
          style={styles.input}
        />
        <Rule ok={longEnough} label="At least 8 characters" />
        <Rule ok={hasNumber} label="Includes a number" />
        <Rule ok={different} label="Different from your current password" />
        <Label>CONFIRM NEW PASSWORD</Label>
        <TextInput
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry={!show}
          placeholder="Type it again"
          placeholderTextColor={theme.textTertiary}
          style={styles.input}
        />
        <View style={styles.spacer} />
        <Button
          label="Update password"
          Variant={ready ? 'White' : 'Dark'}
          onPress={() => {
            if (!ready) return;
            void runRequest(async () => {
              const result = await changePassword(current, next);
              setSignedOut(result.signedOut);
            });
          }}
        />
      </View>
    </PhoneScreen>
  );
}

function Label({ children }: { children: string }) {
const theme = useTheme();
    return (
    <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.4}>
      {children}
    </AppText>
  );
}

function Rule({ ok, label }: { ok: boolean; label: string }) {
const theme = useTheme();
    return (
    <AppText size={13} color={ok ? colors['Green/green-500'] : theme.textSecondary}>
      {ok ? '✓' : '○'} {label}
    </AppText>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  page: { flex: 1, paddingTop: 70, paddingHorizontal: 20, gap: 12, paddingBottom: 36 },
  done: { flex: 1, paddingTop: 70, paddingHorizontal: 20, gap: 12 },
  center: { flex: 1, justifyContent: 'center', gap: 16 },
  input: {
    height: 52,
    borderRadius: 16,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 16,
    color: theme.text,
    fontSize: 16,
  },
  forgot: { alignSelf: 'flex-end' },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  spacer: { flex: 1 },
});
}
