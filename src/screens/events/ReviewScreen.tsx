import { useEffect, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { PhoneScreen } from '../../components/PhoneScreen';
import { EventCtaBar, EventRadio, EventStepHeader, EventTitle } from '../../components/events/EventControls';
import { EditRow, EventDetails, EventHero } from '../../components/events/EventPieces';
import { AppText } from '../../components/AppText';
import { colors, radius } from '../../tokens';
import { currentDraft, loadDraftEvent, publishDraft } from '../../api/session';
import { runRequest } from '../../api/client';
import { celebrate } from '../../components/Toast';

function clockLabel(minutes: number) {
  const hour = Math.floor(minutes / 60) % 12 || 12;
  const suffix = minutes >= 12 * 60 ? 'PM' : 'AM';
  return `${hour}:${String(minutes % 60).padStart(2, '0')} ${suffix}`;
}

export function useDraftReview(kind: 'versus' | 'tournament') {
  const [event, setEvent] = useState<Awaited<ReturnType<typeof loadDraftEvent>>>(null);
  useEffect(() => {
    void loadDraftEvent().then(setEvent).catch(() => setEvent(null));
  }, []);
  const when = event?.timeMinutes == null ? '' : `${clockLabel(event.timeMinutes)} · ${event.duration ?? 0} min`;
  const fee = kind === 'versus' ? '$5.49' : '$20.49';
  return {
    hero: {
      eyebrow: event?.sport ? `${event.sport} · ${kind}` : kind,
      title: event?.title || 'Your event',
      subtitle: [when, event?.place].filter(Boolean).join(' · '),
      height: kind === 'versus' ? 174 : 144,
      ballLeft: kind === 'versus' ? 236 : 238,
      ballTop: kind === 'versus' ? -20 : -34,
    },
    rows: [
      { label: 'Sport', value: event?.sport ?? '' },
      { label: 'When', value: when },
      { label: 'Where', value: event?.place ?? '' },
      { label: 'Hosting fee', value: fee },
    ],
  };
}

export const tournamentRows = [
  { label: 'Sport', value: '' },
  { label: 'Format', value: '' },
  { label: 'When', value: '' },
  { label: 'Where', value: '' },
  { label: 'Fee', value: '' },
  { label: 'Invites', value: '' },
  { label: 'Hosting fee', value: '' },
  { label: 'Visibility', value: '' },
];

export const versusRows = [
  { label: 'Sport', value: '' },
  { label: 'Setup', value: '' },
  { label: 'When', value: '' },
  { label: 'Where', value: '' },
  { label: 'Fee', value: '' },
  { label: 'Hosting fee', value: '' },
];

export function ReviewBody({
  step,
  total,
  hero,
  rows,
  onSetup,
  onDetails,
}: {
  step: string;
  total: string;
  hero: { eyebrow: string; title: string; subtitle: string; height: number; ballLeft: number; ballTop: number };
  rows: { label: string; value: string }[];
  onSetup: () => void;
  onDetails: () => void;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <>
      <EventStepHeader step={step} total={total} />
      <View style={styles.title}>
        <EventTitle kicker={`Step ${step} of ${total}`} title="Review" subtitle="Check the details before it goes live." />
      </View>
      <View style={styles.body}>
        <EventHero {...hero} />
        <EventDetails rows={rows} />
        <EditRow onSetup={onSetup} onDetails={onDetails} />
      </View>
    </>
  );
}

export function ReviewScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const draft = useDraftReview('tournament');
  const format = currentDraft().format;
  const paid = format === 'versus' || format === 'tournament';
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ReviewBody
          step="5"
          total="5"
          hero={draft.hero}
          rows={draft.rows}
          onSetup={() => router.push('/events/tournament-knockout')}
          onDetails={() => router.push('/events/when-where')}
        />
      </ScrollView>
      <View style={styles.cta}>
        <EventCtaBar
          label={paid ? 'Continue to payment' : 'Publish'}
          onPress={() => {
            if (format === 'versus') {
              router.push('/events/versus-payment');
              return;
            }
            if (paid) {
              router.push('/events/tournament-payment');
              return;
            }
            void runRequest(() => publishDraft()).then((ok) => {
              if (ok) celebrate('You’re on', 'People can find it on Discover.', () => router.push('/events/published'));
            });
          }}
        />
      </View>
    </PhoneScreen>
  );
}

export function CheckoutSheet({
  title,
  body,
  lines,
  total,
  method,
  onMethod,
  onPay,
  onBack,
}: {
  title: string;
  body: string;
  lines: { label: string; value: string }[];
  total: string;
  method: 'apple' | 'visa';
  onMethod: (method: 'apple' | 'visa') => void;
  onPay: () => void;
  onBack: () => void;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  return (
    <View style={styles.sheet}>
      <View style={styles.grabber} />
      <View style={styles.head}>
        <View style={styles.badge}>
          <AppText size={11} weight="bold" color={theme.text} tracking={0.66}>
            CHECKOUT
          </AppText>
        </View>
        <AppText size={24} weight="semibold" color={theme.text} leading={30} tracking={-0.48}>
          {title}
        </AppText>
        <AppText size={14} color={theme.textSecondary} leading={20}>
          {body}
        </AppText>
      </View>
      <View style={styles.lines}>
        {lines.map((line, index) => (
          <View key={line.label} style={[styles.line, index === 0 && styles.lineFirst]}>
            <AppText size={14} weight="medium" color={theme.textSoft}>
              {line.label}
            </AppText>
            <AppText size={14} weight="medium" color={theme.textSoft}>
              {line.value}
            </AppText>
          </View>
        ))}
        <View style={styles.line}>
          <AppText size={15} weight="semibold" color={theme.text}>
            Total
          </AppText>
          <AppText size={15} weight="semibold" color={theme.text}>
            {total}
          </AppText>
        </View>
      </View>
      <View style={styles.methods}>
        <Method
          title="Apple Pay"
          sub="Default"
          on={method === 'apple'}
          onPress={() => onMethod('apple')}
        />
        <Method
          title="Visa ending 4242"
          sub="Expires 08/28"
          on={method === 'visa'}
          onPress={() => onMethod('visa')}
        />
      </View>
      <View style={styles.actions}>
        <PressablePay label={`Pay ${total}`} onPress={onPay} />
        <PressableBack onPress={onBack} />
        <AppText size={11} color={theme.textTertiary} leading={16} align="center">
          Charged once for this event. Refunded in full if you cancel before it starts.
        </AppText>
      </View>
    </View>
  );
}

function Method({ title, sub, on, onPress }: { title: string; sub: string; on: boolean; onPress: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable onPress={onPress} style={[styles.method, on ? styles.methodOn : styles.methodOff]}>
      <EventRadio On={on ? 'True' : 'False'} />
      <View>
        <AppText size={15} weight="semibold" color={theme.text}>
          {title}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {sub}
        </AppText>
      </View>
    </Pressable>
  );
}

function PressablePay({ label, onPress }: { label: string; onPress: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable onPress={onPress} style={styles.pay}>
      <AppText size={17} weight="semibold" color={theme.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

function PressableBack({ onPress }: { onPress: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable onPress={onPress} style={styles.back}>
      <AppText size={14} weight="semibold" color={theme.textSecondary}>
        Back to review
      </AppText>
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingHorizontal: 20, paddingBottom: 150 },
  title: { marginTop: 24 },
  body: { marginTop: 24, gap: 16 },
  cta: { position: 'absolute', left: 0, bottom: 0 },
  sheet: {
    position: 'absolute',
    left: 0,
    top: 218,
    width: 402,
    height: 656,
    backgroundColor: theme.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
  },
  grabber: {
    width: 40,
    height: 5,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: colors['Neutral/slate-600'],
    alignSelf: 'center',
    marginTop: 11,
  },
  head: { marginTop: 20, gap: 10 },
  badge: {
    alignSelf: 'flex-start',
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: colors['Blue/blue-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  lines: {
    marginTop: 20,
    backgroundColor: theme.canvas,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  lineFirst: { borderTopWidth: 0 },
  line: {
    minHeight: 41,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: theme.border,
    paddingVertical: 12,
  },
  methods: { marginTop: 20, gap: 8 },
  method: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  methodOn: { backgroundColor: 'rgba(51,92,255,0.12)', borderColor: colors['Blue/blue-500'] },
  methodOff: { backgroundColor: theme.canvas, borderColor: theme.border },
  actions: { marginTop: 20, gap: 6 },
  pay: {
    height: 56,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: colors['Blue/blue-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: { height: 44, alignItems: 'center', justifyContent: 'center' },
});
}
