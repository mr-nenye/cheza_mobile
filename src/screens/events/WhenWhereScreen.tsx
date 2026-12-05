import { useEffect, useRef, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Animated, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { tap } from '../../components/motion';
import { router } from 'expo-router';
import Unfold from '../../../assets/figma/event-icon-unfold.svg';
import Location from '../../../assets/figma/event-icon-location.svg';
import { AppText } from '../../components/AppText';
import { EventOptionCard, SectionLabel } from '../../components/events/EventControls';
import { EventFlow } from '../../components/events/EventShell';
import { radius } from '../../tokens';
import { api, runRequest } from '../../api/client';
import { saveSchedule } from '../../api/session';

const days = Array.from({ length: 14 }, (_, index) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + index);
  return {
    week: index === 0 ? 'Today' : new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date),
    date: String(date.getDate()),
    label: new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).format(date),
  };
});

const durations = ['Full day', '1 hr', '1.5 hr', '2 hr'];

const hours = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
const minuteStops = ['00', '15', '30', '45'];
const periods = ['AM', 'PM'];
const wheelItem = 36;

function clockParts(total: number) {
  const hour24 = Math.floor(total / 60) % 24;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour = String(hour24 % 12 || 12);
  const minute = String(total % 60).padStart(2, '0');
  return { hour, minute: minuteStops.includes(minute) ? minute : '00', period };
}

function fromParts(hour: string, minute: string, period: string) {
  let value = Number(hour) % 12;
  if (period === 'PM') value += 12;
  return value * 60 + Number(minute);
}

function Wheel({ values, selected, onSelect }: { values: string[]; selected: string; onSelect: (value: string) => void }) {
  const theme = useTheme();
  const wheelStyles = useMemo(() => buildWheelStyles(theme), [theme]);
  
  const index = Math.max(0, values.indexOf(selected));
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    pulse.setValue(0.82);
    Animated.spring(pulse, { toValue: 1, useNativeDriver: true, damping: 9, stiffness: 240 }).start();
  }, [pulse, selected]);
  return (
    <View style={wheelStyles.mask}>
      <Animated.View pointerEvents="none" style={[wheelStyles.band, { transform: [{ scale: pulse }] }]} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        snapToInterval={wheelItem}
        decelerationRate="fast"
        contentOffset={{ x: 0, y: index * wheelItem }}
        contentContainerStyle={wheelStyles.pad}
        onMomentumScrollEnd={(event) => {
          const next = Math.min(values.length - 1, Math.max(0, Math.round(event.nativeEvent.contentOffset.y / wheelItem)));
          if (values[next] !== selected) {
            tap('select');
            onSelect(values[next]);
          }
        }}
      >
        {values.map((value) => (
          <View key={value} style={wheelStyles.item}>
            <AppText size={16} weight={value === selected ? 'semibold' : 'medium'} color={value === selected ? theme.text : theme.textTertiary}>
              {value}
            </AppText>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function TimeWheels({ minutes, onChange }: { minutes: number; onChange: (minutes: number) => void }) {
  const theme = useTheme();
  const wheelStyles = useMemo(() => buildWheelStyles(theme), [theme]);
  const parts = clockParts(minutes);
  function update(next: Partial<typeof parts>) {
      const merged = { ...parts, ...next };
    onChange(fromParts(merged.hour, merged.minute, merged.period));
  }
  return (
    <View style={wheelStyles.row}>
      <Wheel values={hours} selected={parts.hour} onSelect={(hour) => update({ hour })} />
      <Wheel values={minuteStops} selected={parts.minute} onSelect={(minute) => update({ minute })} />
      <Wheel values={periods} selected={parts.period} onSelect={(period) => update({ period })} />
    </View>
  );
}

function buildWheelStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    borderRadius: 16,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 8,
  },
  mask: { flex: 1, height: wheelItem * 3, overflow: 'hidden' },
  band: {
    position: 'absolute',
    left: 4,
    right: 4,
    top: wheelItem,
    height: wheelItem,
    borderRadius: 10,
    backgroundColor: theme.surfaceMuted,
  },
  pad: { paddingVertical: wheelItem },
  item: { height: wheelItem, alignItems: 'center', justifyContent: 'center' },
});
}

function clock(minutes: number) {
  const hour = Math.floor(minutes / 60) % 12 || 12;
  const suffix = minutes % (24 * 60) >= 12 * 60 ? 'PM' : 'AM';
  const mins = String(minutes % 60).padStart(2, '0');
  return `${hour}:${mins} ${suffix}`;
}

export function WhenWhereScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [day, setDay] = useState(0);
  const [minutes, setMinutes] = useState(18 * 60 + 30);
  const [duration, setDuration] = useState(0);
  const [place, setPlace] = useState('');
  const [matches, setMatches] = useState<{ id: string; name: string; address: string }[]>([]);
  const [visibility, setVisibility] = useState<'Public' | 'Invite only'>('Public');

  useEffect(() => {
    const query = place.trim().toLowerCase();
    if (query.length < 2) {
      setMatches([]);
      return;
    }
    let cancelled = false;
    api<{ spots: { id: string; name: string; address: string }[] }>('/spots')
      .then((body) => {
        if (cancelled) return;
        setMatches(
          body.spots
            .filter((spot) => spot.name.toLowerCase().includes(query) || spot.address.toLowerCase().includes(query))
            .slice(0, 5),
        );
      })
      .catch(() => {
        if (!cancelled) setMatches([]);
      });
    return () => {
      cancelled = true;
    };
  }, [place]);

  return (
    <EventFlow
      step="3"
      total="5"
      kicker="Step 3 of 5"
      title="When and where"
      subtitle="Set the date, time, venue, and any fees."
      cta="Continue"
      onContinue={() => {
        const lengths = [480, 60, 90, 120];
        void runRequest(() =>
          saveSchedule({
            day,
            timeMinutes: minutes,
            duration: lengths[duration] ?? 90,
            place,
          }),
        ).then((ok) => {
          if (ok) router.push('/events/invite');
        });
      }}
    >
      <View style={styles.when}>
        <View style={styles.head}>
          <SectionLabel>Starts</SectionLabel>
          <AppText size={12} color={theme.textTertiary}>
            {days[day].label}
          </AppText>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dayScroll}
          contentContainerStyle={styles.dayRow}
        >
          {days.map((item, index) => {
            const on = index === day;
            return (
              <Pressable key={`${item.week}-${item.date}-${index}`} onPress={() => setDay(index)} style={[styles.chip, on ? styles.chipOn : styles.chipOff]}>
                <AppText size={11} weight="medium" color={on ? theme.onAccent : theme.textSecondary}>
                  {item.week}
                </AppText>
                <AppText size={18} weight="semibold" color={on ? theme.onAccent : theme.text}>
                  {item.date}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={styles.timeRow}>
          <View style={styles.kick}>
            <View>
              <AppText size={11} color={theme.textSecondary}>
                Kick-off
              </AppText>
              <AppText size={15} weight="semibold" color={theme.text}>
                {clock(minutes)}
              </AppText>
            </View>
          </View>
          <Pressable onPress={() => setDuration((value) => (value + 1) % durations.length)} style={styles.duration}>
            <View>
              <AppText size={11} color={theme.textSecondary}>
                Duration
              </AppText>
              <AppText size={15} weight="semibold" color={theme.text}>
                {durations[duration]}
              </AppText>
            </View>
            <Unfold />
          </Pressable>
        </View>
        <TimeWheels minutes={minutes} onChange={setMinutes} />
      </View>
      <View style={styles.venueBlock}>
        <SectionLabel>Venue</SectionLabel>
        <View style={styles.venue}>
          <View style={styles.pin}>
            <Location />
          </View>
          <View style={styles.venueCopy}>
            <TextInput
              value={place}
              onChangeText={setPlace}
              placeholder="Add a venue"
              placeholderTextColor={theme.textTertiary}
              style={styles.venueInput}
            />
          </View>
        </View>
        {matches.map((spot) => (
          <Pressable key={spot.id} onPress={() => setPlace(spot.name)} style={styles.match}>
            <AppText size={14} weight="semibold" color={theme.text}>
              {spot.name}
            </AppText>
            <AppText size={12} color={theme.textSecondary}>
              {spot.address}
            </AppText>
          </Pressable>
        ))}
      </View>
      <View style={styles.visibility}>
        <EventOptionCard
          title="Public"
          sub="Anyone nearby can join"
          Selected={visibility === 'Public' ? 'On' : 'Off'}
          onPress={() => setVisibility('Public')}
        />
        <EventOptionCard
          title="Invite only"
          sub="Share a private link"
          Selected={visibility === 'Invite only' ? 'On' : 'Off'}
          onPress={() => setVisibility('Invite only')}
        />
      </View>
    </EventFlow>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  when: { gap: 10 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dayScroll: { width: 382, marginRight: -20 },
  dayRow: { gap: 8 },
  chip: { width: 56, height: 64, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  chipOn: { backgroundColor: theme.accent, borderColor: theme.accent },
  chipOff: { backgroundColor: theme.surface, borderColor: theme.border },
  timeRow: { flexDirection: 'row', gap: 8 },
  kick: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingLeft: 14,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeControl: { flexDirection: 'row', gap: 4 },
  timeButton: {
    width: 28,
    height: 28,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  duration: {
    width: 180,
    height: 56,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  venueBlock: { gap: 10 },
  venue: {
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pin: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  venueCopy: { flex: 1 },
  venueInput: { color: theme.text, fontSize: 15, padding: 0 },
  match: { paddingVertical: 8, gap: 2 },
  visibility: { flexDirection: 'row', gap: 8 },
});
}
