import { ReactNode, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { runRequest } from '../../api/client';
import { openEventDraft, saveEventDetails } from '../../api/session';
import { PhoneScreen } from '../PhoneScreen';
import { EventCtaBar, EventStepHeader, EventTitle, EventTypeGrid, EventTypeId } from './EventControls';
import { EventSportRow, SetupSport } from './EventPieces';

const routes: Record<EventTypeId, '/events/pickup' | '/events/versus' | '/events/recurring' | '/events/tournament-knockout'> = {
  Pickup: '/events/pickup',
  Versus: '/events/versus',
  Recurring: '/events/recurring',
  Tournament: '/events/tournament-knockout',
};

export function EventFlow({
  step,
  total,
  kicker,
  title,
  subtitle,
  cta,
  onContinue,
  children,
  pad = 24,
}: {
  step: string;
  total: string;
  kicker: string;
  title: string;
  subtitle?: string;
  cta: string;
  onContinue: () => void;
  children: ReactNode;
  pad?: number;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <EventStepHeader step={step} total={total} />
        <View style={{ marginTop: pad }}>
          <EventTitle kicker={kicker} title={title} subtitle={subtitle} />
        </View>
        <View style={styles.body}>{children}</View>
      </ScrollView>
      <View style={styles.cta}>
        <EventCtaBar label={cta} onPress={onContinue} />
      </View>
    </PhoneScreen>
  );
}

export function SetupFlow({
  step,
  total,
  subtitle,
  sport,
  type,
  children,
}: {
  step: string;
  total: string;
  subtitle: string;
  sport: SetupSport;
  type: EventTypeId;
  children: ReactNode;
}) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <EventFlow
      step={step}
      total={total}
      kicker={`Step ${step} of ${total}`}
      title="What kind of event?"
      subtitle={subtitle}
      cta="Continue"
      onContinue={() => {
        void runRequest(async () => {
          await openEventDraft(type, sport);
          await saveEventDetails();
        }).then((ok) => {
          if (ok) router.push('/events/when-where');
        });
      }}
    >
      <EventSportRow sport={sport} />
      <EventTypeGrid
        Selected={type}
        onSelect={(next) => {
          if (next !== type) router.replace(routes[next]);
        }}
      />
      <View style={styles.divider} />
      {children}
    </EventFlow>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingHorizontal: 20, paddingBottom: 150 },
  body: { marginTop: 24, gap: 22 },
  cta: { position: 'absolute', left: 0, bottom: 0 },
  divider: { height: 1, backgroundColor: theme.border },
});
}
