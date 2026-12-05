import { useMemo } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { router } from 'expo-router';
import Ball from '../../../assets/figma/sport-football-published.svg';
import { publishedEvent, type SetupDetails } from '../../api/session';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { EventCtaBar, EventStepHeader } from '../../components/events/EventControls';
import { colors, radius } from '../../tokens';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function setupLine(details: SetupDetails | undefined) {
  if (!details) return '';
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const bits = [
    typeof details.players === 'number' ? `${details.players} players` : '',
    details.level ?? '',
    details.side ?? '',
    details.opponent ?? '',
    details.repeat ?? '',
    details.days?.length ? details.days.map((day) => names[day] ?? '').filter(Boolean).join(' ') : '',
    details.endless ? 'No end date' : typeof details.sessions === 'number' ? `${details.sessions} sessions` : '',
  ];
  return bits.filter(Boolean).join(' · ');
}

function whenLabel(day: number | null, minutes: number | null, place: string | null) {
  const parts: string[] = [];
  if (day != null && minutes != null) {
    const hour = Math.floor(minutes / 60);
    const minute = String(minutes % 60).padStart(2, '0');
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const clock = `${hour % 12 || 12}:${minute} ${suffix}`;
    parts.push(`${days[day] ?? 'Day'} · ${clock}`);
  }
  if (place) parts.push(place);
  return parts.join(' · ') || 'Schedule saved';
}

export function PublishedScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const event = publishedEvent();
  const title = event?.title || 'Your event';
  const format = event?.format ? event.format[0].toUpperCase() + event.format.slice(1) : 'Event';
  const when = event ? whenLabel(event.day, event.timeMinutes, event.place) : 'It is live on the map';
  const shareText = event?.place ? `${title} · ${when}` : title;
  const setup = setupLine(event?.details);

  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <EventStepHeader step="5" total="5" />
        <View style={styles.copy}>
          <AppText size={26} weight="semibold" color={theme.text} leading={32} tracking={-0.52} align="center">
            Event published
          </AppText>
          <AppText size={14} color={theme.textSecondary} leading={20} align="center">
            It is live. Share it so people can find it.
          </AppText>
        </View>
        <View style={styles.card}>
          <View style={styles.hero}>
            <View style={styles.ballSlot}>
              <View style={styles.ball}>
                <Ball />
              </View>
            </View>
            <View style={styles.pill}>
              <AppText size={12} weight="semibold" color={theme.text}>
                {format}
              </AppText>
            </View>
            <View style={styles.heroText}>
              <AppText size={32} weight="semibold" color={theme.text} leading={48} tracking={-0.64}>
                {title}
              </AppText>
              <AppText size={14} weight="medium" color="rgba(255,255,255,0.85)" leading={21}>
                {when}
              </AppText>
            </View>
            <View style={styles.link}>
              <AppText size={14} color={theme.text} style={styles.linkText}>
                {title}
              </AppText>
              <Pressable style={styles.copyButton} onPress={() => { void Share.share({ message: shareText }); }}>
                <AppText size={13} weight="semibold" color={theme.text}>
                  Share
                </AppText>
              </Pressable>
            </View>
          </View>
          <View style={styles.footer}>
            <AppText size={14} color="#f7f7f7">
              {setup || event?.sport || 'Open'}
            </AppText>
            <AppText size={13} color="rgba(255,255,255,0.85)">
              People can join from Discover.
            </AppText>
          </View>
        </View>
      </ScrollView>
      <View style={styles.cta}>
        <EventCtaBar label="Finish" onPress={() => router.push('/profile')} />
      </View>
    </PhoneScreen>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingHorizontal: 20, paddingBottom: 150 },
  copy: { marginTop: 60, gap: 8, alignItems: 'center' },
  card: { marginTop: 22, borderRadius: 24, overflow: 'hidden' },
  hero: { height: 353, backgroundColor: colors['Green/green-500'], overflow: 'hidden' },
  ballSlot: { position: 'absolute', left: 166, top: -34, width: 232, height: 232, opacity: 0.9 },
  ball: { position: 'absolute', left: -21.4, top: -6.4 },
  pill: {
    position: 'absolute',
    left: 20,
    top: 20,
    height: 24,
    paddingHorizontal: 10,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: 'rgba(14,16,23,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: { position: 'absolute', left: 20, top: 192, width: 240 },
  link: {
    position: 'absolute',
    left: 20,
    top: 285,
    width: 322,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(34,37,48,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(43,48,59,0.1)',
    paddingLeft: 15,
    paddingRight: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  linkText: { flex: 1 },
  copyButton: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 9,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: { backgroundColor: '#1a9a56', padding: 12, gap: 10 },
  badges: { flexDirection: 'row', paddingLeft: 0 },
  cta: { position: 'absolute', left: 0, bottom: 0 },
  badge: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
