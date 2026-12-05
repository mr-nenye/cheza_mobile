import { useEffect, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Pressable, StyleSheet, View } from 'react-native';
import Minus from '../../../assets/figma/event-icon-minus.svg';
import Plus from '../../../assets/figma/event-icon-plus.svg';
import { AppText } from '../../components/AppText';
import { EventNameField, EventSegmented, EventStepper, EventToggle, SectionLabel } from '../../components/events/EventControls';
import { SetupFlow } from '../../components/events/EventShell';
import { currentDraft, rememberDetails, rememberTitle } from '../../api/session';
import { colors, radius } from '../../tokens';

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function RecurringScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [name, setName] = useState(currentDraft().title);
  const [repeat, setRepeat] = useState('Weekly');
  const [selected, setSelected] = useState<boolean[]>([false, false, false, false, false, false, false]);
  const [players, setPlayers] = useState(10);
  const [endless, setEndless] = useState(false);
  const [sessions, setSessions] = useState(8);
  const weekdays = [1, 2, 3, 4, 5, 6, 0];

  useEffect(() => {
    rememberDetails({
      players,
      repeat,
      days: selected.flatMap((on, index) => (on ? [weekdays[index]] : [])),
      sessions: endless ? undefined : sessions,
      endless,
    });
  }, [players, repeat, selected, sessions, endless]);

  return (
    <SetupFlow step="2" total="4" subtitle="A regular slot your crew can count on." sport="Basketball" type="Recurring">
      <View style={styles.stack}>
        <EventNameField
          label="Event name"
          value={name}
          onChangeText={(value) => {
            setName(value);
            rememberTitle(value);
          }}
        />
        <View style={styles.labeled}>
          <SectionLabel>Repeats</SectionLabel>
          <EventSegmented options={['Weekly', 'Biweekly', 'Monthly']} selected={repeat} onSelect={setRepeat} />
        </View>
        <View style={styles.labeled}>
          <SectionLabel>On</SectionLabel>
          <View style={styles.days}>
            {days.map((day, index) => {
              const on = selected[index];
              return (
                <Pressable
                  key={`${day}-${index}`}
                  onPress={() => setSelected((current) => current.map((value, item) => (item === index ? !value : value)))}
                  style={[styles.day, on ? styles.dayOn : styles.dayOff]}
                >
                  <AppText size={13} weight="semibold" color={on ? theme.onAccent : theme.text}>
                    {day}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
        <EventStepper
          label="Players per session"
          value={String(players)}
          onMinus={() => setPlayers((count) => Math.max(2, count - 1))}
          onPlus={() => setPlayers((count) => count + 1)}
        />
        <View style={styles.end}>
          <View style={styles.endTop}>
            <View>
              <AppText size={15} weight="semibold" color={theme.text}>
                No end date
              </AppText>
              <AppText size={12} color={theme.textSecondary}>
                Runs until you stop it
              </AppText>
            </View>
            <EventToggle On={endless ? 'True' : 'False'} onPress={() => setEndless((value) => !value)} />
          </View>
          <View style={styles.sessions}>
            <View>
              <AppText size={15} weight="semibold" color={theme.text}>
                Sessions
              </AppText>
              <AppText size={12} color={theme.textSecondary}>
                Last session Fri, Dec 18
              </AppText>
            </View>
            <View style={styles.control}>
              <Pressable onPress={() => setSessions((count) => Math.max(1, count - 1))} style={styles.minus}>
                <Minus />
              </Pressable>
              <AppText size={18} weight="semibold" color={theme.text} align="center" style={styles.value}>
                {String(sessions)}
              </AppText>
              <Pressable onPress={() => setSessions((count) => count + 1)} style={styles.plus}>
                <Plus />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </SetupFlow>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  stack: { gap: 22 },
  labeled: { gap: 8 },
  days: { flexDirection: 'row', gap: 6 },
  day: { flex: 1, height: 40, borderRadius: radius['Radius/radius-full'], borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  dayOn: { backgroundColor: theme.accent, borderColor: theme.accent },
  dayOff: { backgroundColor: theme.surface, borderColor: theme.border },
  end: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 14,
    paddingTop: 12,
  },
  endTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sessions: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    paddingTop: 12,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  control: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  minus: {
    width: 36,
    height: 36,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    width: 36,
    height: 36,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: colors['Blue/blue-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: { minWidth: 24 },
});
}
