import { useState, type ReactNode, useMemo } from 'react';
import { setTheme, useTheme, type ChezaTheme } from '../theme';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Pin from '../../assets/figma/icon-map-pin.svg';
import Calendar from '../../assets/figma/icon-calendar.svg';
import Chevron from '../../assets/figma/icon-chevron-right.svg';
import { AppText } from '../components/AppText';
import { IconButton } from '../components/IconButton';
import { PhoneScreen } from '../components/PhoneScreen';
import { colors } from '../tokens';
import { logout, saveSettings, useCheza, type AccountSettings } from '../api/session';
import { SignInGate } from '../components/SignInGate';
import { toast } from '../components/Toast';


const radii = ['2 mi', '5 mi', '10 mi'] as const;

export function SettingsScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const account = useCheza();
  const user = account.user;
  const saved = user?.settings;
  const [radius, setRadius] = useState<string | null>(saved?.radiusMiles ? `${saved.radiusMiles} mi` : null);
  const [invites, setInvites] = useState(saved?.invites ?? false);
  const [reminders, setReminders] = useState(saved?.reminders ?? false);
  const [scores, setScores] = useState(saved?.scores ?? false);
  const [messages, setMessages] = useState(saved?.messages ?? false);
  const [visible, setVisible] = useState(saved?.visibility !== 'only-me');
  const [going, setGoing] = useState(saved?.going ?? false);

  if (!account.ready) return <PhoneScreen><View /></PhoneScreen>;
  if (!account.token) {
    return (
      <SignInGate
        title="Sign in to change settings"
        body="Notifications, privacy, and your home area belong to an account."
      />
    );
  }

  function commit(patch: Partial<AccountSettings>, undo: () => void) {
    void saveSettings(patch).then(
      () => toast('Saved'),
      (error: unknown) => {
        undo();
        toast(error instanceof Error ? error.message : 'Could not save', 'bad');
      },
    );
  }

  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <IconButton onPress={() => router.back()} />
        <AppText size={32} weight="semibold" leading={38} tracking={-0.6} color={theme.text}>
          Settings
        </AppText>
        <Pressable style={styles.profile} onPress={() => router.push('/edit-profile')}>
          <View style={styles.avatar}>
            <AppText size={16} weight="semibold" color={theme.text}>
              {(user?.name ?? '').trim().slice(0, 1).toUpperCase()}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText size={16} weight="semibold" color={theme.text}>
              {user?.name ?? ''}
            </AppText>
            <AppText size={13} leading={18} color={theme.textSecondary}>
              Edit profile, sports, and skill level
            </AppText>
          </View>
          <Chevron width={16} height={16} />
        </Pressable>
        <Section label="PLAYING">
          <Row label="Home area" value={user?.homeArea || ''} icon={<Pin width={18} height={18} />} onPress={() => router.push('/edit-profile')} />
          <View style={styles.row}>
            <View style={styles.icon}>
              <AppText size={14} color={theme.text}>
                ➤
              </AppText>
            </View>
            <AppText size={15} weight="medium" color={theme.text} style={styles.flex}>
              Search radius
            </AppText>
            <View style={styles.chips}>
              {radii.map((item) => {
                const on = radius === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => {
                      const previous = radius;
                      setRadius(item);
                      commit({ radiusMiles: Number(item.replace(' mi', '')) }, () => setRadius(previous));
                    }}
                    style={[styles.chip, on && styles.chipOn]}
                  >
                    <AppText size={12} weight="semibold" color={on ? theme.onAccent : theme.textSecondary}>
                      {item}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <Row label="Availability" value={saved?.availability || ''} icon={<Calendar width={18} height={18} />} onPress={() => router.push('/availability')} />
        </Section>
        <Section label="APPEARANCE">
          <View style={styles.row}>
            <AppText size={15} weight="medium" color={theme.text} style={styles.flex}>
              Appearance
            </AppText>
            <View style={styles.chips}>
              {(['light', 'dark'] as const).map((name) => {
                const on = theme.name === name;
                return (
                  <Pressable key={name} onPress={() => setTheme(name)} style={[styles.chip, on && styles.chipOn]}>
                    <AppText size={12} weight="semibold" color={on ? theme.onAccent : theme.textSecondary}>
                      {name === 'light' ? 'Light' : 'Dark'}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </Section>
        <Section label="NOTIFICATIONS">
          <Toggle label="Game invites" sub="When a host or team invites you" on={invites} onPress={() => { const next = !invites; setInvites(next); commit({ invites: next }, () => setInvites(!next)); }} />
          <Toggle label="Match reminders" sub="2 hours before games you joined" on={reminders} onPress={() => { const next = !reminders; setReminders(next); commit({ reminders: next }, () => setReminders(!next)); }} />
          <Toggle label="Live scores" sub="Teams and competitions you follow" on={scores} onPress={() => { const next = !scores; setScores(next); commit({ scores: next }, () => setScores(!next)); }} />
          <Toggle label="Messages" sub="Direct messages and team chat" on={messages} onPress={() => { const next = !messages; setMessages(next); commit({ messages: next }, () => setMessages(!next)); }} />
        </Section>
        <Section label="PRIVACY">
          <Row
            label="Profile visibility"
            value={visible ? 'Everyone' : 'Only me'}
            onPress={() => {
              const next = !visible;
              setVisible(next);
              commit({ visibility: next ? 'everyone' : 'only-me' }, () => setVisible(!next));
            }}
          />
          <Toggle
            label="Show me in Who’s going"
            sub="People at an event can see you joined"
            on={going}
            onPress={() => {
              const next = !going;
              setGoing(next);
              commit({ going: next }, () => setGoing(!next));
            }}
          />
          <Row label="Blocked people" value={String(user?.blocked?.length ?? 0)} onPress={() => router.push('/blocked')} />
        </Section>
        <Section label="ACCOUNT">
          <Row label="Email" value={user?.email ?? ''} />
          <Row label="Change password" onPress={() => router.push('/change-password')} />
          <Row label="Help and support" onPress={() => router.push('/help')} />
          <Row label="Privacy" onPress={() => router.push('/privacy')} />
          <Row label="Terms" onPress={() => router.push('/terms')} />
        </Section>
        <Pressable
          style={styles.logout}
          onPress={() => {
            void logout().then(() => router.replace('/login'));
          }}
        >
          <AppText size={16} weight="semibold" color={theme.text}>
            Log out
          </AppText>
        </Pressable>
        <Pressable onPress={() => router.push('/delete-account')}>
          <AppText size={14} weight="medium" color={colors['Red/red-500']} align="center">
            Delete account
          </AppText>
        </Pressable>
      </ScrollView>
    </PhoneScreen>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.section}>
      <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.6}>
        {label}
      </AppText>
      <View style={styles.list}>{children}</View>
    </View>
  );
}

function Row({
  label,
  value,
  icon,
  onPress,
}: {
  label: string;
  value?: string;
  icon?: ReactNode;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable style={styles.row} onPress={onPress}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <AppText size={15} weight="medium" color={theme.text} style={styles.flex}>
        {label}
      </AppText>
      {value ? (
        <AppText size={13} color={theme.textSecondary} numberOfLines={1}>
          {value}
        </AppText>
      ) : null}
      <Chevron width={16} height={16} />
    </Pressable>
  );
}

function Toggle({ label, sub, on, onPress }: { label: string; sub: string; on: boolean; onPress: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable style={styles.toggleRow} onPress={onPress}>
      <View style={styles.flex}>
        <AppText size={15} weight="semibold" color={theme.text}>
          {label}
        </AppText>
        <AppText size={13} color={theme.textSecondary}>
          {sub}
        </AppText>
      </View>
      <View style={[styles.switch, on && styles.switchOn]}>
        <View style={styles.knob} />
      </View>
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 70, paddingHorizontal: 20, paddingBottom: 48, gap: 18 },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: theme.surface,
    borderRadius: 18,
    padding: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: { flex: 1 },
  section: { gap: 8 },
  list: { backgroundColor: theme.surface, borderRadius: 18, overflow: 'hidden' },
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: { flexDirection: 'row', backgroundColor: theme.canvas, borderRadius: 12, padding: 3, gap: 2 },
  chip: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 9 },
  chipOn: { backgroundColor: theme.accent },
  toggleRow: {
    minHeight: 63,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  switch: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors['Neutral/slate-600'],
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  switchOn: { backgroundColor: colors['Blue/blue-500'], justifyContent: 'flex-end' },
  knob: { width: 22, height: 22, borderRadius: 11, backgroundColor: theme.paper },
  logout: {
    height: 52,
    borderRadius: 16,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
