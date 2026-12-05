import { useEffect, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { IconButton } from '../components/IconButton';
import { PhoneScreen } from '../components/PhoneScreen';
import { colors } from '../tokens';
import { api, runRequest } from '../api/client';
import { restoreAccount, scheduleDeletion, useCheza } from '../api/session';


const reasons = ['Not playing anymore', 'Moving away', 'Too many notifications', 'Privacy concerns', 'Something else'];

export function DeleteAccountScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const account = useCheza();
  const [events, setEvents] = useState(0);
  const [confirm, setConfirm] = useState('');
  const [reason, setReason] = useState<string | null>(null);
  const [deletionAt, setDeletionAt] = useState<string | null>(null);
  const [armed, setArmed] = useState(false);
  const clubs = account.clubs;
  const ready = confirm.trim() === 'DELETE';
  useEffect(() => {
    if (!ready) setArmed(false);
  }, [ready]);

  useEffect(() => {
    if (!account.token) return;
    let cancelled = false;
    api<{ events: unknown[] }>('/me/events', { token: account.token })
      .then((body) => {
        if (!cancelled) setEvents(body.events.length);
      })
      .catch(() => {
        if (!cancelled) setEvents(0);
      });
    return () => {
      cancelled = true;
    };
  }, [account.token]);

  if (deletionAt) {
    const when = new Date(deletionAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return (
      <PhoneScreen>
        <View style={styles.done}>
          <IconButton onPress={() => router.replace('/login')} />
          <View style={styles.center}>
            <AppText size={24} weight="semibold" leading={32} color={theme.text} align="center">
              Account scheduled for deletion
            </AppText>
            <AppText size={15} leading={22} color={theme.textSecondary} align="center">
              Log back in before {when} to restore everything. After that, it’s gone for good.
            </AppText>
            <Pressable
              style={styles.undo}
              onPress={() => {
                void runRequest(() => restoreAccount()).then((ok) => {
                  if (ok) router.back();
                });
              }}
            >
              <AppText size={15} weight="semibold" color={theme.text}>
                Undo
              </AppText>
            </Pressable>
          </View>
        </View>
      </PhoneScreen>
    );
  }

  return (
    <PhoneScreen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <IconButton onPress={() => router.back()} />
        <AppText size={32} weight="semibold" leading={38} tracking={-0.6} color={theme.text}>
          Delete your account?
        </AppText>
        <AppText size={15} leading={22} color={theme.textSecondary}>
          This can’t be undone after 30 days. Here’s what happens:
        </AppText>
        <View style={styles.card}>
          <Consequence
            title={events === 0 ? 'No events you host' : `${events} ${events === 1 ? 'event' : 'events'} you host get cancelled`}
            body={events === 0 ? 'Nothing is cancelled.' : 'Players on those events are notified.'}
          />
          <Consequence
            title={clubs.length === 0 ? 'You don’t own a club' : `You own ${clubs.map((club) => club.name).join(', ')}`}
            body={clubs.length === 0 ? 'No club is deleted with this account.' : 'Hand it to another admin first, or the club is deleted too.'}
          />
          <Consequence title="Your match history is removed" body="Results stay in competitions but show as “Former player”." />
        </View>
        <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.4}>
          WHY ARE YOU LEAVING? (OPTIONAL)
        </AppText>
        <View style={styles.reasons}>
          {reasons.map((item) => {
            const on = reason === item;
            return (
              <Pressable key={item} onPress={() => setReason(item)} style={[styles.reason, on && styles.reasonOn]}>
                <AppText size={14} weight="medium" color={theme.text}>
                  {item}
                </AppText>
              </Pressable>
            );
          })}
        </View>
        <AppText size={14} color={theme.textSecondary}>
          Type DELETE to confirm
        </AppText>
        <TextInput
          value={confirm}
          onChangeText={setConfirm}
          autoCapitalize="characters"
          placeholder="DELETE"
          placeholderTextColor={theme.textTertiary}
          style={styles.input}
        />
        <Pressable
          disabled={!ready}
          style={[styles.delete, !ready && styles.deleteOff]}
          onPress={() => {
            if (!armed) {
              setArmed(true);
              return;
            }
            void runRequest(async () => {
              const result = await scheduleDeletion();
              setDeletionAt(result.deletionAt);
            });
          }}
        >
          <AppText size={16} weight="semibold" color={ready ? theme.text : theme.textTertiary}>
            {armed ? 'Tap again to delete' : 'Delete account'}
          </AppText>
        </Pressable>
      </ScrollView>
    </PhoneScreen>
  );
}

function Consequence({ title, body }: { title: string; body: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.consequence}>
      <AppText size={15} weight="semibold" color={theme.text}>
        {title}
      </AppText>
      <AppText size={13} leading={18} color={theme.textSecondary}>
        {body}
      </AppText>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  content: { paddingTop: 70, paddingHorizontal: 20, paddingBottom: 40, gap: 14 },
  done: { flex: 1, paddingTop: 70, paddingHorizontal: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  card: { backgroundColor: theme.surface, borderRadius: 18, overflow: 'hidden' },
  consequence: { paddingHorizontal: 16, paddingVertical: 14, gap: 4, borderBottomWidth: 1, borderBottomColor: theme.border },
  reasons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  reason: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  reasonOn: { backgroundColor: theme.surfaceMuted },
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
  delete: {
    height: 52,
    borderRadius: 26,
    backgroundColor: colors['Red/red-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteOff: { backgroundColor: theme.surface },
  undo: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 22,
    paddingVertical: 10,
  },
});
}
