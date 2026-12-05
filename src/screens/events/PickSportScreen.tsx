import { FC, useEffect, useRef, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { PanResponder, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SvgProps } from 'react-native-svg';
import Search from '../../../assets/figma/event-search.svg';
import ArrowLeft from '../../../assets/figma/event-arrow-left-18.svg';
import ArrowRight from '../../../assets/figma/event-arrow-right-18.svg';
import KindDot from '../../../assets/figma/event-kind-dot.svg';
import FootballCenter from '../../../assets/figma/event-sport-football.svg';
import FootballGray from '../../../assets/figma/event-sport-football-gray.svg';
import BasketballLarge from '../../../assets/figma/sport-basketball-lg.svg';
import BasketballGray from '../../../assets/figma/sport-basketball-lg-gray.svg';
import Nfl from '../../../assets/figma/sport-nfl.svg';
import NflGray from '../../../assets/figma/sport-nfl-gray.svg';
import Boxing from '../../../assets/figma/sport-boxing.svg';
import BoxingGray from '../../../assets/figma/sport-boxing-gray.svg';
import Chess from '../../../assets/figma/sport-chess.svg';
import ChessGray from '../../../assets/figma/sport-chess-gray.svg';
import Pool from '../../../assets/figma/sport-pool.svg';
import PoolGray from '../../../assets/figma/sport-pool-gray.svg';
import Bowling from '../../../assets/figma/sport-bowling.svg';
import BowlingGray from '../../../assets/figma/sport-bowling-gray.svg';
import Archery from '../../../assets/figma/sport-archery.svg';
import ArcheryGray from '../../../assets/figma/sport-archery-gray.svg';
import { AppText } from '../../components/AppText';
import { EventFlow } from '../../components/events/EventShell';
import { radius } from '../../tokens';
import { rememberSport } from '../../api/session';

type Slide = {
  name: string;
  kind: string;
  center: FC<SvgProps>;
  gray: FC<SvgProps>;
  centerWidth: number;
  centerHeight: number;
};

const team = 'Team sport · Teams compete';
const solo = 'Individual sport · Players compete';

const sports: Slide[] = [
  { name: 'Football', kind: team, center: FootballCenter, gray: FootballGray, centerWidth: 140, centerHeight: 140 },
  { name: 'Basketball', kind: team, center: BasketballLarge, gray: BasketballGray, centerWidth: 132.8, centerHeight: 132.8 },
  { name: 'NFL', kind: team, center: Nfl, gray: NflGray, centerWidth: 42, centerHeight: 40 },
  { name: 'Boxing', kind: solo, center: Boxing, gray: BoxingGray, centerWidth: 42, centerHeight: 48 },
  { name: 'Chess', kind: solo, center: Chess, gray: ChessGray, centerWidth: 40, centerHeight: 48 },
  { name: 'Pool', kind: solo, center: Pool, gray: PoolGray, centerWidth: 40, centerHeight: 40 },
  { name: 'Bowling', kind: solo, center: Bowling, gray: BowlingGray, centerWidth: 30, centerHeight: 32 },
  { name: 'Archery', kind: solo, center: Archery, gray: ArcheryGray, centerWidth: 42, centerHeight: 40 },
];

function fitted(width: number, height: number, box: number) {
  const scale = box / Math.max(width, height);
  return { width: width * scale, height: height * scale };
}

function SideIcon({ sport, left }: { sport: Slide; left: number }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const size = fitted(sport.centerWidth, sport.centerHeight, 44);
  const top = 45 + 70 - size.height / 2;
  const Icon = sport.gray;
  return (
    <View style={[styles.side, { left, top, width: size.width, height: size.height }]}>
      <Icon width={size.width} height={size.height} />
    </View>
  );
}

export function PickSportScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [index, setIndex] = useState(0);
  const [query, setQuery] = useState('');
  const shown = query.trim()
    ? sports.filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()))
    : sports;
  const count = shown.length;
  const safeIndex = count === 0 ? 0 : index % count;
  const indexRef = useRef(0);
  indexRef.current = safeIndex;
  const countRef = useRef(count);
  countRef.current = count;
  const sport = shown[safeIndex];
  const earlier = safeIndex > 1 ? shown[safeIndex - 2] : null;
  const previous = safeIndex > 0 ? shown[safeIndex - 1] : null;
  const next = count > 1 ? shown[(safeIndex + 1) % count] : null;
  const after = count > 2 && (safeIndex + 2) % count !== safeIndex ? shown[(safeIndex + 2) % count] : null;
  useEffect(() => {
    setIndex(0);
  }, [query]);
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderRelease: (_, gesture) => {
        const total = countRef.current;
        if (total < 2) return;
        if (gesture.dx < -24) setIndex((indexRef.current + 1) % total);
        else if (gesture.dx > 24) setIndex((indexRef.current + total - 1) % total);
      },
    }),
  ).current;

  return (
    <EventFlow
      step="1"
      total="4"
      kicker="Step 1 of 4"
      title="Pick a sport"
      subtitle="Swipe to browse or search. The sport in the centre is the one you are hosting."
      cta="Continue"
      onContinue={() => {
        if (!sport) return;
        rememberSport(sport.name);
        router.push('/events/pickup');
      }}
    >
      <View style={styles.step}>
        <View style={styles.search}>
          <Search />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search sport"
            placeholderTextColor={theme.textTertiary}
            style={styles.searchInput}
          />
        </View>
        <View style={styles.carousel} {...pan.panHandlers}>
          {sport ? (
            <View style={[styles.center, sport.name === 'Football' && styles.glow]}>
              <sport.center width={140} height={140} />
            </View>
          ) : (
            <AppText size={15} color={theme.textSecondary} style={styles.empty}>
              No sport matches that search.
            </AppText>
          )}
          {earlier ? <SideIcon sport={earlier} left={-20} /> : null}
          {previous ? <SideIcon sport={previous} left={56} /> : null}
          {next ? <SideIcon sport={next} left={302} /> : null}
          {after ? <SideIcon sport={after} left={378} /> : null}
        </View>
        <View style={styles.picker}>
          <Pressable
            accessibilityLabel="Previous sport"
            onPress={() => {
              if (count < 2) return;
              setIndex((current) => (current + count - 1) % count);
            }}
            style={[styles.arrow, { left: 55 }]}
          >
            <ArrowLeft />
          </Pressable>
          <AppText size={24} weight="semibold" color={theme.text} tracking={-0.48} align="center" style={styles.name}>
            {sport?.name ?? '—'}
          </AppText>
          <Pressable
            accessibilityLabel="Next sport"
            onPress={() => {
              if (count < 2) return;
              setIndex((current) => (current + 1) % count);
            }}
            style={[styles.arrow, { left: 267 }]}
          >
            <ArrowRight />
          </Pressable>
        </View>
        <View style={styles.meta}>
          <View style={styles.kind}>
            <KindDot />
            <AppText size={12} weight="medium" color={theme.textSoft}>
              {sport?.kind ?? 'Search for a sport'}
            </AppText>
          </View>
          <View style={styles.dots}>
            {(shown.length > 0 ? shown : sports).map((item, dot) => (
              <View key={item.name} style={dot === safeIndex && shown.length > 0 ? styles.dotOn : styles.dot} />
            ))}
          </View>
        </View>
      </View>
    </EventFlow>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  step: { gap: 18 },
  search: {
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: theme.text,
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    padding: 0,
  },
  carousel: { height: 230, marginHorizontal: -20, width: 402, overflow: 'hidden' },
  center: { position: 'absolute', left: 131, top: 45, width: 140, height: 140 },
  empty: { position: 'absolute', left: 24, right: 24, top: 96, textAlign: 'center' },
  glow: {
    shadowColor: '#335cff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 4,
  },
  side: { position: 'absolute' },
  picker: { height: 40, alignItems: 'center', justifyContent: 'center' },
  arrow: {
    position: 'absolute',
    top: 0,
    width: 40,
    height: 40,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: { width: 140 },
  meta: { alignItems: 'center', gap: 14 },
  kind: {
    height: 28,
    paddingLeft: 13,
    paddingRight: 13,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dotOn: { width: 18, height: 6, borderRadius: radius['Radius/radius-full'], backgroundColor: theme.accent },
  dot: { width: 6, height: 6, borderRadius: radius['Radius/radius-full'], backgroundColor: theme.border },
});
}
