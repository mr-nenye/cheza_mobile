import { ImageSourcePropType, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { useEffect, useState, useMemo } from 'react';
import { router } from 'expo-router';
import MapPin from '../../../assets/figma/icon-map-pin.svg';
import ChevronDown from '../../../assets/figma/icon-chevron-down.svg';
import Weather from '../../../assets/figma/icon-weather.svg';
import SearchIcon from '../../../assets/figma/icon-search-field.svg';
import MapIcon from '../../../assets/figma/icon-map.svg';
import Island from '../../../assets/figma/empty-island.svg';
import { AppText } from '../../components/AppText';
import { ActionDock } from '../../components/ActionDock';
import { PhoneScreen } from '../../components/PhoneScreen';
import { ChipRow, SpotChip } from '../../components/SpotChip';
import { SpotCard } from '../../components/SpotCard';
import { colors } from '../../tokens';
import { sportArt } from './sports';
import { ListedEvent, loadDiscover, selectFeatured } from '../../api/session';
import { Arrive, Settle } from '../../components/motion';
import { useLiveConditions } from '../map/useLiveConditions';

type Mode = 'home' | 'basketball' | 'empty';


const sports = [
  { label: 'Football', icon: sportArt.football, href: '/discover' },
  { label: 'Basketball', icon: sportArt.basketball, href: '/discover/basketball' },
  { label: 'Chess', icon: sportArt.chess },
  { label: 'Pool', icon: sportArt.pool },
  { label: 'Boxing', icon: sportArt.boxing },
  { label: 'Bowling', icon: sportArt.bowling },
  { label: 'Archery', icon: sportArt.archery },
] as const;

export function DiscoverScreen({ mode = 'home' }: { mode?: Mode }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const basketball = mode === 'basketball';
  const conditions = useLiveConditions();
  const [events, setEvents] = useState<ListedEvent[] | null>(null);
  useEffect(() => {
    if (mode !== 'home' && mode !== 'basketball') return;
    let cancelled = false;
    loadDiscover()
      .then((week) => {
        if (!cancelled) setEvents(week);
      })
      .catch(() => {
        if (!cancelled) setEvents([]);
      });
    return () => {
      cancelled = true;
    };
  }, [mode]);
  const visible = (events?.filter((event) => (basketball ? event.sport === 'Basketball' : true)) ?? null)?.slice().sort((a, b) => {
    const aToday = a.details.when?.startsWith('Today') ? 0 : 1;
    const bToday = b.details.when?.startsWith('Today') ? 0 : 1;
    return aToday - bToday;
  }) ?? null;
  const count = visible?.length ?? 0;
  const weather = conditions.temperature.startsWith('--') ? conditions.condition : `${conditions.temperature} · ${conditions.condition}`;
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Header
          location={conditions.location}
          weather={weather}
          subtitle={
            visible == null
              ? 'Looking nearby'
              : count === 0
                ? 'Nothing scheduled near you yet'
                : basketball
                  ? `${count} basketball ${count === 1 ? 'event' : 'events'} this week near you`
                  : `${count} ${count === 1 ? 'thing' : 'things'} to play this week`
          }
          selected={basketball ? 'Basketball' : 'All sports'}
        />
        {visible == null ? null : count === 0 || mode === 'empty' ? (
          <View style={styles.empty}>
            <Settle>
              <Island />
            </Settle>
            <View style={styles.emptyCopy}>
              <AppText size={24} weight="semibold" leading={32} tracking={-0.48} color={theme.text} align="center">
                It’s cold here
              </AppText>
              <AppText size={16} leading={24} color={theme.textSecondary} align="center">
                Be the first to create an event
              </AppText>
            </View>
          </View>
        ) : (
          <ShortOnPlayers events={visible ?? []} />
        )}
      </ScrollView>
      <ActionDock Active="Discover" fade />
    </PhoneScreen>
  );
}

function Header({ location, weather, subtitle, selected }: { location: string; weather: string; subtitle: string; selected: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.header}>
      <View style={styles.topRow}>
        <View style={styles.place}>
          <MapPin />
          <AppText size={13} weight="semibold" color={theme.text}>
            {location}
          </AppText>
          <ChevronDown />
        </View>
        <View style={styles.weather}>
          <Weather />
          <AppText size={12} weight="medium" color={theme.textSecondary}>
            {weather}
          </AppText>
        </View>
      </View>
      <View style={styles.titles}>
        <AppText size={32} weight="semibold" leading={38} tracking={-0.64} color={theme.text}>
          Discover
        </AppText>
        <AppText size={14} leading={20} color={theme.textSecondary}>
          {subtitle}
        </AppText>
      </View>
      <View style={styles.searchRow}>
        <Pressable style={styles.search} onPress={() => router.push('/discover/search')}>
          <SearchIcon />
          <AppText size={15} color={theme.textTertiary} numberOfLines={1} style={styles.searchText}>
            Sports, venues, teams, people
          </AppText>
        </Pressable>
        <Pressable style={styles.mapBtn} onPress={() => router.push('/map')}>
          <MapIcon />
          <AppText size={14} weight="semibold" color={theme.text}>
            Map
          </AppText>
        </Pressable>
      </View>
      <ChipRow>
        <SpotChip label="All sports" selected={selected === 'All sports'} onPress={() => router.push('/discover')} />
        {sports.map((sport) => (
          <SpotChip
            key={sport.label}
            label={sport.label}
            icon={sport.icon}
            selected={selected === sport.label}
            onPress={'href' in sport ? () => router.push(sport.href) : undefined}
          />
        ))}
      </ChipRow>
    </View>
  );
}

function spotsLeft(event: ListedEvent) {
  const capacity = event.details.capacity ?? 10;
  const filled = event.details.filled ?? event.players;
  const left = Math.max(capacity - filled, 0);
  return left === 1 ? '1 spot left' : `${left} spots left`;
}

const sportIcon: Record<string, ImageSourcePropType> = {
  Archery: sportArt.archery,
  Basketball: sportArt.basketball,
  Boxing: sportArt.boxing,
  Chess: sportArt.chess,
  Football: sportArt.football,
  NFL: sportArt.nfl,
  Pool: sportArt.pool,
  Bowling: sportArt.bowling,
};

const sportColor: Record<string, string> = {
  Archery: colors['Blue/blue-500'],
  Basketball: colors['Orange/orange-500'],
  Boxing: colors['Yellow/yellow-500'],
  Chess: colors['Sky/sky-500'],
  Football: colors['Green/green-500'],
  NFL: colors['Red/red-500'],
  Pool: colors['Purple/purple-500'],
  Bowling: colors['Purple/purple-500'],
};

function ShortOnPlayers({ events }: { events: ListedEvent[] }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const cards = events.map((event) => {
    const color = sportColor[event.sport] ?? colors['Orange/orange-500'];
    return {
      id: event.id,
      icon: sportIcon[event.sport] ?? sportArt.football,
      kind: `${event.sport} · ${event.details.kind ?? event.format}`,
      kindColor: color,
      when: event.details.when ?? '',
      title: event.title,
      place: event.details.distance ? `${event.place} · ${event.details.distance}` : (event.place ?? ''),
      filled: event.details.filled ?? event.players,
      total: event.details.capacity ?? 10,
      fill: color,
      known: event.details.known ?? 'Open',
      spots: spotsLeft(event),
    };
  });
  return (
    <View style={styles.block}>
      <View style={styles.pad}>
        <AppText size={17} weight="semibold" color={theme.text}>
          Short on players
        </AppText>
        <AppText size={13} color={theme.textSecondary}>
          Join and the game goes ahead
        </AppText>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hRow}>
        {cards.map((item, index) => (
          <Arrive key={item.title} index={index}>
            <SpotCard
              {...item}
              onPress={() => {
                if ('id' in item && item.id) selectFeatured(item.id);
                router.push('/discover/event');
              }}
            />
          </Arrive>
        ))}
      </ScrollView>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingBottom: 160 },
  header: { paddingHorizontal: 20, gap: 16 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  place: {
    height: 32,
    borderRadius: 9999,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 8,
    paddingRight: 10,
  },
  weather: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  titles: { gap: 4 },
  searchRow: { flexDirection: 'row', gap: 8 },
  search: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
  },
  searchText: { flex: 1 },
  mapBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
  },
  empty: {
    marginTop: 30,
    height: 556,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 80,
    gap: 20,
  },
  emptyCopy: { gap: 8, width: '100%' },
  sectionPad: { marginTop: 30, paddingHorizontal: 20 },
  block: { marginTop: 30, gap: 12 },
  pad: { paddingHorizontal: 20, gap: 2 },
  padWide: { paddingHorizontal: 20 },
  next: {
    height: 235,
    borderRadius: 22,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    overflow: 'hidden',
  },
  nextBody: { padding: 16, gap: 16 },
  nextTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  matchRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  crests: { width: 88, height: 49 },
  crestGreen: {
    position: 'absolute',
    left: 0,
    top: 2,
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colors['Green/green-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  crestBlue: {
    position: 'absolute',
    left: 36,
    top: -1,
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors['Blue/blue-500'],
    borderWidth: 3,
    borderColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchCopy: { flex: 1, gap: 2 },
  kickRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  confirmed: { alignItems: 'flex-end', gap: 6 },
  dots: { flexDirection: 'row', gap: 3 },
  dot: { width: 10, height: 10, borderRadius: 3 },
  dotOn: { backgroundColor: colors['Green/green-500'] },
  dotOff: { backgroundColor: theme.surfaceMuted },
  rsvp: {
    borderTopWidth: 1,
    borderTopColor: theme.surfaceMuted,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rsvpLabel: { flex: 1 },
  cant: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors['Product/avatar-6'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  in: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 9999,
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20 },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 9999,
    backgroundColor: colors['Red/red-500'],
    boxShadow: '0px 0px 0px 4px rgba(251,55,72,0.2)',
  },
  hRow: { paddingHorizontal: 20, gap: 10 },
  liveCard: {
    width: 252,
    borderRadius: 18,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    padding: 14,
    gap: 10,
  },
  liveTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sport18: { width: 18, height: 18 },
  flex: { flex: 1 },
  clock: {
    height: 20,
    paddingHorizontal: 7,
    borderRadius: 9999,
    backgroundColor: 'rgba(251,55,72,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreLine: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  swatch: { width: 20, height: 20, borderRadius: 6 },
  week: { marginTop: 30, paddingHorizontal: 20, gap: 14 },
  split: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  days: { flexDirection: 'row', gap: 4 },
  day: {
    flex: 1,
    height: 64,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  dayOn: { backgroundColor: theme.accent, borderColor: theme.accent },
  dayOff: { borderColor: theme.surfaceMuted },
  dayDots: { flexDirection: 'row', gap: 2, height: 4 },
  dayDot: { width: 4, height: 4, borderRadius: 9999 },
  weekBlock: { gap: 10 },
  weekRow: { flexDirection: 'row', gap: 8 },
  timeCol: { width: 50, paddingTop: 14 },
  weekCard: {
    flex: 1,
    height: 108,
    borderRadius: 18,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    padding: 14,
    gap: 12,
  },
  weekTop: { flexDirection: 'row', gap: 12 },
  icon40: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sport26: { width: 26, height: 26 },
  weekFoot: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  faces: { flexDirection: 'row', paddingRight: 6 },
  face: {
    width: 26,
    height: 26,
    borderRadius: 9999,
    borderWidth: 2,
    borderColor: theme.surface,
    marginRight: -6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  comp: {
    width: 232,
    borderRadius: 18,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    padding: 14,
    gap: 14,
  },
  compTop: { flexDirection: 'row', justifyContent: 'space-between' },
  badge: { height: 22, paddingHorizontal: 8, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  track: { height: 4, borderRadius: 9999, backgroundColor: theme.surfaceMuted, overflow: 'hidden' },
  trackFill: { height: 4, borderRadius: 9999 },
  team: {
    width: 156,
    height: 178,
    borderRadius: 18,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    padding: 14,
    gap: 12,
  },
  teamTop: { flexDirection: 'row', justifyContent: 'space-between' },
  crest44: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sport22: { width: 22, height: 22 },
  form: { flexDirection: 'row', gap: 3 },
  formBar: { flex: 1, height: 4, borderRadius: 9999 },
  people: { marginTop: 30, paddingHorizontal: 20, gap: 12 },
  peopleCard: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 18,
    paddingVertical: 4,
  },
  person: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 10 },
  avatar: { width: 40, height: 40, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  follow: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 9999,
    backgroundColor: theme.accent,
    borderWidth: 1,
    borderColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  following: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors['Product/avatar-6'],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
