import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { SegmentedTabs } from '../../components/SegmentedTabs';
import { colors } from '../../tokens';
import { livePink, sportArt } from './sports';

export type BracketMode = 'live' | 'seeded' | 'finished';

const ink = colors['Neutral Colors/neutral 950'];

type Side = { mark: string; name: string; seed: string; score?: string; color: string; markColor?: string; win?: boolean };
type Match = { status?: string; live?: boolean; a: Side; b: Side };

const r16: Match[] = [
  { status: 'FT', a: { mark: 'P2B', name: 'Pier 2', seed: '1', score: '62', color: colors['Orange/orange-500'], win: true }, b: { mark: 'INW', name: 'Inwood', seed: '16', score: '51', color: colors['Sky/sky-500'] } },
  { status: 'FT', a: { mark: 'HHT', name: 'Harlem', seed: '8', score: '58', color: colors['Red/red-500'] }, b: { mark: 'AST', name: 'Astoria', seed: '9', score: '60', color: '#22d3bb', win: true } },
  { status: 'LIVE · Q3 4:12', live: true, a: { mark: 'BSB', name: 'Bed-Stuy', seed: '4', score: '54', color: colors['Yellow/yellow-500'], win: true }, b: { mark: 'FB5', name: 'Flatbush', seed: '13', score: '48', color: colors['Purple/purple-500'] } },
  { status: 'FT · OT', a: { mark: 'BXB', name: 'Bronx', seed: '5', score: '71', color: colors['Orange/orange-500'], win: true }, b: { mark: 'RHR', name: 'Red Hook', seed: '12', score: '66', color: colors['Red/red-500'] } },
  { status: 'FT', a: { mark: 'UTK', name: 'Uptown', seed: '3', score: '49', color: colors['Green/green-500'] }, b: { mark: 'SPK', name: 'Sunset Pk', seed: '14', score: '55', color: colors['Orange/orange-500'], win: true } },
  { status: 'FT', a: { mark: 'BWB', name: 'Bushwick', seed: '6', score: '64', color: colors['Yellow/yellow-500'], win: true }, b: { mark: 'MHV', name: 'Mott Haven', seed: '11', score: '57', color: colors['Sky/sky-500'] } },
  { status: 'FT', a: { mark: 'CPR', name: 'Chelsea', seed: '7', score: '52', color: colors['Blue/blue-500'] }, b: { mark: 'CHC', name: 'Crown Hts', seed: '10', score: '68', color: colors['Red/red-500'], win: true } },
  { status: 'FT', a: { mark: 'RKR', name: 'Rockaway', seed: '2', score: '59', color: colors['Green/green-500'] }, b: { mark: 'LES', name: 'LES', seed: '15', score: '61', color: colors['Purple/purple-500'], win: true } },
];

const quarters: Match[] = [
  { status: 'Sat 3:00 PM', a: { mark: 'P2B', name: 'Pier 2', seed: '1', color: colors['Orange/orange-500'] }, b: { mark: 'AST', name: 'Astoria', seed: '9', color: '#22d3bb' } },
  { status: 'Sun 1:00 PM', a: { mark: 'BXB', name: 'Bronx', seed: '5', color: colors['Orange/orange-500'] }, b: { mark: 'SPK', name: 'Sunset Pk', seed: '14', color: colors['Sky/sky-500'] } },
  { status: 'FT', a: { mark: 'SPK', name: 'Sunset Pk', seed: '14', score: '44', color: colors['Orange/orange-500'] }, b: { mark: 'BWB', name: 'Bushwick', seed: '6', score: '50', color: colors['Yellow/yellow-500'], win: true } },
  { status: 'Sat 5:00 PM', a: { mark: 'CHC', name: 'Crown Hts', seed: '10', color: colors['Red/red-500'] }, b: { mark: 'LES', name: 'LES', seed: '15', color: colors['Purple/purple-500'] } },
];

const later: Match[] = [
  { status: 'Nov 1', a: { mark: 'TBD', name: 'TBD', seed: '', color: colors['Product/avatar-6'] }, b: { mark: 'TBD', name: 'TBD', seed: '', color: colors['Product/avatar-6'] } },
  { status: 'Nov 1', a: { mark: 'BWB', name: 'Bushwick', seed: '6', color: colors['Yellow/yellow-500'] }, b: { mark: 'TBD', name: 'TBD', seed: '', color: colors['Product/avatar-6'] } },
];

const seededQuarters: Match[] = [1, 4, 3, 2].map((seed, i) => ({
  status: 'Sun 4:00 PM',
  a: { mark: String(seed), name: `Seed ${seed}`, seed: String(seed), color: colors['Purple/purple-500'], markColor: '#ffffff' },
  b: { mark: String(9 - seed), name: `Seed ${9 - seed}`, seed: String(9 - seed), color: colors['Purple/purple-500'], markColor: '#ffffff' },
}));

const boxer = (mark: string, name: string, seed: string, win?: boolean): Side => ({
  mark,
  name,
  seed,
  color: win ? colors['Yellow/yellow-500'] : colors['Red/red-500'],
  markColor: ink,
  win,
});

const gloves: Match[][] = [
  [
    { status: 'Advances · bye', a: boxer('NB', 'N. Brooks', '1', true), b: { mark: '—', name: 'Bye', seed: '', color: colors['Product/avatar-6'] } },
    { status: 'FT · UD', a: boxer('DC', 'D. Cruz', '4', true), b: boxer('TM', 'T. Moore', '5') },
    { status: 'Advances · bye', a: boxer('KA', 'K. Alvarez', '2', true), b: { mark: '—', name: 'Bye', seed: '', color: colors['Product/avatar-6'] } },
    { status: 'FT · KO R2', a: boxer('RJ', 'R. Johnson', '3'), b: boxer('LF', 'L. Ford', '6', true) },
  ],
  [
    { status: 'FT · SD', a: boxer('NB', 'N. Brooks', '1', true), b: boxer('DC', 'D. Cruz', '4') },
    { status: 'FT · TKO R3', a: boxer('KA', 'K. Alvarez', '2'), b: boxer('LF', 'L. Ford', '6', true) },
  ],
  [{ status: 'FT · UD', a: boxer('NB', 'N. Brooks', '1', true), b: boxer('LF', 'L. Ford', '6') }],
];

import { useLocalSearchParams } from 'expo-router';
import { RecordDetail } from './RecordDetail';

export function BracketScreen({ mode = 'live' }: { mode?: BracketMode }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const { id } = useLocalSearchParams<{ id?: string }>();
  void mode;
  return <RecordDetail path={id ? `/competitions/${id}` : null} />;
  return (
    <PhoneScreen>
      <View style={{ flex: 1, paddingTop: 72, paddingHorizontal: 20, gap: 16 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={24} weight="semibold" color={theme.text}>
          Nothing here yet
        </AppText>
      </View>
    </PhoneScreen>
  );
  const seeded = mode === 'seeded';
  const finished = mode === 'finished';
  const kicker = seeded ? '32 players · Starts Sun' : finished ? '6 boxers · Finished' : '16 teams · Quarter-finals';
  const title = seeded ? 'Washington Sq Blitz Open' : finished ? 'Golden Gloves NYC · 69kg' : 'Rucker Fall Cup';
  const icon = seeded ? sportArt.chess : finished ? sportArt.boxing : sportArt.basketball;
  const columns = seeded
    ? [
        { label: 'Quarters', matches: seededQuarters },
        { label: 'Semis', matches: [tbd('Sun 4:45 PM'), tbd('Sun 4:45 PM')] },
        { label: 'Final', matches: [tbd('Sun 5:30 PM')] },
      ]
    : finished
      ? [
          { label: 'Quarters', matches: gloves[0] },
          { label: 'Semis', matches: gloves[1] },
          { label: 'Final', matches: gloves[2] },
        ]
      : [
          { label: 'R16', matches: r16 },
          { label: 'Quarters', matches: quarters },
          { label: 'Semis', matches: later },
          { label: 'Final', matches: [tbd('Nov 2 · 6 PM')] },
        ];
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Back">
            <Back width={20} height={20} />
          </Pressable>
          <View style={styles.titles}>
            <AppText size={12} color={theme.textSecondary}>
              {kicker}
            </AppText>
            <AppText size={20} weight="semibold" leading={26} color={theme.text} numberOfLines={1}>
              {title}
            </AppText>
          </View>
          <View style={styles.sport}>
            <Image source={icon} style={styles.art} />
          </View>
        </View>
        <SegmentedTabs
          tabs={['Overview', 'Fixtures', 'Bracket']}
          active="Bracket"
          gap={24}
          onChange={(tab) => {
            if (tab === 'Fixtures') router.push('/discover/knockout');
            if (tab === 'Overview') router.push('/discover/competition');
          }}
        />
        <View style={styles.intro}>
          <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
            {seeded ? 'TOP 8 PLAYOFF' : 'KNOCKOUT BRACKET'}
          </AppText>
          <AppText size={13} weight="medium" color={theme.textTertiary}>
            {seeded ? 'Seeded after round 5' : 'Tap a team to trace their path'}
          </AppText>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.columns}>
          {columns.map((column) => (
            <View key={column.label} style={styles.column}>
              <View style={styles.colHead}>
                <AppText size={12} weight="bold" color={theme.text} tracking={0.72}>
                  {column.label.toUpperCase()}
                </AppText>
              </View>
              {column.matches.map((match, index) => (
                <MatchCard key={`${column.label}-${index}`} match={match} />
              ))}
            </View>
          ))}
        </ScrollView>
        {finished ? (
          <View style={styles.champion}>
            <AppText size={12} weight="semibold" color={theme.textSecondary} tracking={0.48}>
              CHAMPION
            </AppText>
            <AppText size={20} weight="semibold" color={theme.text}>
              Nia Brooks
            </AppText>
            <AppText size={13} color={theme.textSecondary}>
              Champion · UD
            </AppText>
          </View>
        ) : null}
      </ScrollView>
    </PhoneScreen>
  );
}

function tbd(status: string): Match {
  return {
    status,
    a: { mark: 'TBD', name: 'TBD', seed: '', color: colors['Product/avatar-6'] },
    b: { mark: 'TBD', name: 'TBD', seed: '', color: colors['Product/avatar-6'] },
  };
}

function MatchCard({ match }: { match: Match }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.matchWrap}>
      {match.status ? (
        <AppText size={11} weight="semibold" color={match.live ? livePink : theme.textSecondary}>
          {match.status}
        </AppText>
      ) : null}
      <View style={[styles.match, match.live && styles.liveRing]}>
        <SideRow side={match.a} live={match.live} />
        <SideRow side={match.b} live={match.live} />
      </View>
    </View>
  );
}

function SideRow({ side, live }: { side: Side; live?: boolean }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.side}>
      <View style={[styles.badge, { backgroundColor: side.color }]}>
        <AppText size={8} weight="bold" color={side.markColor ?? ink}>
          {side.mark}
        </AppText>
      </View>
      <AppText size={13} weight="semibold" color={side.win ? theme.text : theme.textSecondary} numberOfLines={1} style={styles.name}>
        {side.name}
      </AppText>
      {side.seed ? (
        <AppText size={10} weight="medium" color={theme.textTertiary}>
          {side.seed}
        </AppText>
      ) : null}
      {side.score ? (
        <View style={[styles.score, side.win ? styles.scoreWin : live ? styles.scoreLive : styles.scoreLose]}>
          <AppText size={13} weight="bold" color={side.win ? theme.onAccent : live ? livePink : theme.textSecondary}>
            {side.score}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 60 },
  header: {
    backgroundColor: '#0e1017',
    paddingTop: 62,
    paddingBottom: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: 9999,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titles: { width: 250 },
  sport: { width: 44, height: 44, borderRadius: 12, backgroundColor: theme.surface, alignItems: 'center', justifyContent: 'center' },
  art: { width: 28, height: 28 },
  intro: { paddingHorizontal: 20, paddingTop: 18, flexDirection: 'row', justifyContent: 'space-between' },
  columns: { paddingHorizontal: 20, paddingTop: 12, gap: 28 },
  column: { width: 152, gap: 18 },
  colHead: {
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchWrap: { gap: 6 },
  match: { backgroundColor: theme.surfaceMuted, borderRadius: 12, padding: 3, gap: 3 },
  liveRing: { boxShadow: '0px 0px 0px 1.5px #fb3748' },
  side: {
    height: 30,
    borderRadius: 9,
    backgroundColor: theme.canvas,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 5,
    paddingRight: 4,
  },
  badge: { width: 20, height: 20, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  name: { flex: 1 },
  score: { minWidth: 24, height: 22, borderRadius: 6, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  scoreWin: { backgroundColor: theme.accent },
  scoreLose: { backgroundColor: theme.surface },
  scoreLive: { backgroundColor: 'rgba(251,55,72,0.16)' },
  champion: { marginHorizontal: 20, marginTop: 18, borderRadius: 16, backgroundColor: theme.surface, padding: 16, gap: 4 },
});
}
