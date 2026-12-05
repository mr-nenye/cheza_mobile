import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { SegmentedTabs } from '../../components/SegmentedTabs';
import { StatCard } from '../../components/StatCard';
import { colors } from '../../tokens';
import { livePink, sportArt } from './sports';

export type CompetitionTab = 'Overview' | 'Table' | 'Focused' | 'Stats';

const ink = colors['Neutral Colors/neutral 950'];

const tabs = ['Overview', 'Table', 'Fixtures', 'Stats'] as const;
const href = {
  Overview: '/discover/competition',
  Table: '/discover/competition-table',
  Fixtures: '/discover/knockout',
  Stats: '/discover/competition-stats',
} as const;

const rows = [
  { rank: '1', rankColor: colors['Green/green-500'], name: 'Kips Bay Athletic', color: colors['Yellow/yellow-500'], pl: '6', diff: '+11', pts: '16' },
  { rank: '2', rankColor: colors['Green/green-500'], name: 'Red Hook Rovers', color: colors['Product/avatar-6'], pl: '6', diff: '+9', pts: '15' },
  { rank: '3', rankColor: colors['Green/green-500'], name: 'Bowery FC', color: colors['Green/green-500'], pl: '6', diff: '+7', pts: '15', you: true },
  { rank: '4', rankColor: colors['Green/green-500'], name: 'Astoria Hearts', color: colors['Product/avatar-6'], pl: '6', diff: '+4', pts: '12' },
  { rank: '5', rankColor: '#99a0ae', name: 'East River United', color: colors['Blue/blue-500'], pl: '6', diff: '+2', pts: '10' },
  { rank: '6', rankColor: '#99a0ae', name: 'Gowanus Athletic', color: colors['Product/avatar-6'], pl: '6', diff: '0', pts: '9' },
  { rank: '7', rankColor: '#99a0ae', name: 'Harlem Lions', color: colors['Red/red-500'], pl: '6', diff: '-3', pts: '7' },
  { rank: '8', rankColor: '#99a0ae', name: 'Chelsea Piers FC', color: colors['Product/avatar-6'], pl: '6', diff: '-6', pts: '5' },
  { rank: '9', rankColor: '#99a0ae', name: 'Bushwick Ballers FC', color: colors['Product/avatar-6'], pl: '6', diff: '-10', pts: '3' },
  { rank: '10', rankColor: colors['Red/red-500'], name: 'Inwood Rangers', color: colors['Product/avatar-6'], pl: '6', diff: '-14', pts: '1' },
];

const scorers = [
  { letters: 'KM', color: colors['Yellow/yellow-500'], name: 'Kofi Mensah', team: 'Kips Bay Athletic', value: '9', unit: 'goals' },
  { letters: 'MR', color: colors['Green/green-500'], name: 'Maya Reyes', team: 'Bowery FC', value: '7', unit: 'goals' },
  { letters: 'TS', color: colors['Red/red-500'], name: 'Theo Santos', team: 'Harlem Lions', value: '6', unit: 'goals' },
  { letters: 'AC', color: colors['Yellow/yellow-500'], name: 'Ari Cohen', team: 'Kips Bay Athletic', value: '5', unit: 'goals' },
  { letters: 'JL', color: colors['Green/green-500'], name: 'Jordan Lee', team: 'Bowery FC', value: '4', unit: 'goals' },
];

const assists = [
  { letters: 'MR', color: colors['Green/green-500'], name: 'Maya Reyes', team: 'Bowery FC', value: '8', unit: 'assists' },
  { letters: 'LV', color: colors['Blue/blue-500'], name: 'Luis Vega', team: 'East River United', value: '6', unit: 'assists' },
  { letters: 'AC', color: colors['Yellow/yellow-500'], name: 'Ari Cohen', team: 'Kips Bay Athletic', value: '5', unit: 'assists' },
  { letters: 'NB', color: colors['Red/red-500'], name: 'Nia Brooks', team: 'Bowery FC', value: '4', unit: 'assists' },
  { letters: 'DW', color: colors['Red/red-500'], name: 'Dre Walker', team: 'Harlem Lions', value: '3', unit: 'assists' },
];

const around = [
  { rank: '1', name: 'Kips Bay Athletic', color: colors['Yellow/yellow-500'], pts: '16', form: ['g', 'g', 'd', 'g', 'g'] },
  { rank: '2', name: 'Red Hook Rovers', color: colors['Product/avatar-6'], pts: '15', form: ['g', 'g', 'g', 'r', 'g'] },
  { rank: '3', name: 'Bowery FC', color: colors['Green/green-500'], pts: '15', form: ['g', 'g', 'r', 'g', 'g'], you: true },
  { rank: '4', name: 'Astoria Hearts', color: colors['Product/avatar-6'], pts: '12', form: ['g', 'r', 'g', 'g', 'r'] },
];

import { useLocalSearchParams } from 'expo-router';
import { RecordDetail } from './RecordDetail';

export function CompetitionScreen({ tab = 'Overview' }: { tab?: CompetitionTab }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const { id } = useLocalSearchParams<{ id?: string }>();
  void tab;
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
  const active = tab === 'Focused' ? 'Table' : tab;
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <Pressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Back">
              <Back width={20} height={20} />
            </Pressable>
            <View style={styles.titles}>
              <AppText size={12} color={theme.textSecondary}>
                Football 7s · Matchday 7 of 10
              </AppText>
              <AppText size={20} weight="semibold" leading={26} color={theme.text} numberOfLines={1}>
                Hudson Sunday League
              </AppText>
            </View>
            <View style={styles.sport}>
              <Image source={sportArt.football} style={styles.sportArt} />
            </View>
          </View>
          <AppText size={12} color={theme.textSecondary}>
            Bowery FC · your team
          </AppText>
          <View style={styles.stats}>
            <StatCard value="3rd" label="Rank" valueColor={colors['Green/green-500']} />
            <StatCard value="5" label="Wins" />
            <StatCard value="1" label="Losses" />
            <StatCard value="0" label="Draws" />
          </View>
        </View>
        <SegmentedTabs
          tabs={tabs}
          active={active}
          onChange={(next) => {
            if (next === 'Fixtures') router.push('/discover/knockout');
            else router.push(href[next as keyof typeof href]);
          }}
        />
        {tab === 'Overview' ? <Overview /> : null}
        {tab === 'Table' ? <Table /> : null}
        {tab === 'Focused' ? <Focused /> : null}
        {tab === 'Stats' ? <Stats /> : null}
      </ScrollView>
    </PhoneScreen>
  );
}

function Overview() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.body}>
      <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
        LIVE
      </AppText>
      <Pressable style={styles.live} onPress={() => router.push('/discover/live')}>
        <View style={styles.liveTop}>
          <AppText size={13} weight="semibold" color={theme.text}>
            Matchday 7
          </AppText>
          <View style={styles.clock}>
            <View style={styles.liveDot} />
            <AppText size={11} weight="semibold" color={livePink}>
              67′
            </AppText>
          </View>
        </View>
        <Score name="Kips Bay Athletic" color={colors['Yellow/yellow-500']} score="2" strong />
        <Score name="Harlem Lions" color={colors['Red/red-500']} score="1" />
      </Pressable>
      <View style={styles.split}>
        <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
          UP NEXT
        </AppText>
        <Pressable onPress={() => router.push('/discover/knockout')}>
          <AppText size={13} weight="semibold" color={theme.link}>
            All fixtures
          </AppText>
        </Pressable>
      </View>
      <Fixture title="Bowery FC vs East River United" meta="Sat 8:00 PM · McCarren Park" />
      <Fixture title="Red Hook Rovers vs Astoria Hearts" meta="Sun 11:00 AM · Red Hook Fields" />
      <View style={styles.scorer}>
        <View style={[styles.avatar, { backgroundColor: colors['Yellow/yellow-500'] }]}>
          <AppText size={12} weight="bold" color={ink}>
            KM
          </AppText>
        </View>
        <View style={styles.flex}>
          <AppText size={11} weight="semibold" color={theme.textSecondary} tracking={0.66}>
            TOP SCORER
          </AppText>
          <AppText size={14} weight="semibold" color={theme.text}>
            Kofi Mensah
          </AppText>
          <AppText size={12} color={theme.textSecondary}>
            Kips Bay Athletic
          </AppText>
        </View>
        <AppText size={22} weight="semibold" color={theme.text}>
          9
        </AppText>
      </View>
    </View>
  );
}

function Score({ name, color, score, strong }: { name: string; color: string; score: string; strong?: boolean }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.score}>
      <View style={[styles.swatch, { backgroundColor: color }]} />
      <AppText size={14} color={theme.text} style={styles.flex}>
        {name}
      </AppText>
      <AppText size={16} weight="bold" color={strong ? theme.text : theme.textSecondary}>
        {score}
      </AppText>
    </View>
  );
}

function Fixture({ title, meta }: { title: string; meta: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <Pressable style={styles.fixture} onPress={() => router.push('/discover/match')}>
      <AppText size={14} weight="semibold" color={theme.text}>
        {title}
      </AppText>
      <AppText size={12} color={theme.textSecondary}>
        {meta}
      </AppText>
    </Pressable>
  );
}

function Table() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.body}>
      <View style={styles.table}>
        <View style={styles.tableHead}>
          <AppText size={11} weight="semibold" color={theme.textTertiary} tracking={0.44} style={styles.rankCol}>
            {' '}
          </AppText>
          <AppText size={11} weight="semibold" color={theme.textTertiary} tracking={0.44} style={styles.flex}>
            {' '}
          </AppText>
          <AppText size={11} weight="semibold" color={theme.textTertiary} tracking={0.44} style={styles.num}>
            PL
          </AppText>
          <AppText size={11} weight="semibold" color={theme.textTertiary} tracking={0.44} style={styles.diff}>
            DIFF
          </AppText>
          <AppText size={11} weight="semibold" color={theme.textTertiary} tracking={0.44} style={styles.pts}>
            PTS
          </AppText>
        </View>
        {rows.map((row) => (
          <Pressable
            key={row.rank}
            style={[styles.tableRow, row.you && styles.you]}
            onPress={row.name === 'East River United' ? () => router.push('/discover/competition-focused') : undefined}
          >
            <AppText size={13} weight="semibold" color={row.rankColor} style={styles.rankCol}>
              {row.rank}
            </AppText>
            <View style={styles.teamCell}>
              <View style={[styles.pip, { backgroundColor: row.color }]} />
              <AppText size={13} weight="medium" color={theme.text} numberOfLines={1} style={styles.flex}>
                {row.name}
              </AppText>
            </View>
            <AppText size={13} color={theme.textSecondary} style={styles.num}>
              {row.pl}
            </AppText>
            <AppText size={13} color={theme.textSecondary} style={styles.diff}>
              {row.diff}
            </AppText>
            <AppText size={13} weight="bold" color={theme.text} style={styles.pts}>
              {row.pts}
            </AppText>
          </Pressable>
        ))}
      </View>
      <View style={styles.legend}>
        <Legend color={colors['Green/green-500']} label="Playoffs" />
        <Legend color={colors['Blue/blue-500']} label="Your team" />
        <Legend color={colors['Red/red-500']} label="Relegation" />
      </View>
    </View>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <AppText size={12} color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function Focused() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.body}>
      <View style={styles.toggle}>
        <Pressable style={styles.toggleSide} onPress={() => router.push('/discover/competition-table')}>
          <AppText size={13} weight="semibold" color={theme.textSoft}>
            Full table
          </AppText>
        </Pressable>
        <View style={styles.toggleOn}>
          <AppText size={13} weight="semibold" color={theme.onAccent}>
            Focused
          </AppText>
        </View>
      </View>
      <View style={styles.hero}>
        <View style={styles.split}>
          <View>
            <AppText size={11} weight="semibold" color={theme.text} tracking={0.88}>
              BOWERY FC
            </AppText>
            <AppText size={44} weight="semibold" leading={50} tracking={-0.88} color={theme.text}>
              3rd
            </AppText>
          </View>
          <View style={styles.points}>
            <AppText size={28} weight="semibold" leading={34} color={theme.text}>
              15
            </AppText>
            <AppText size={12} color={theme.text}>
              points
            </AppText>
          </View>
        </View>
        <AppText size={12} color={theme.text}>
          Last 5
        </AppText>
        <View style={styles.letters}>
          {['W', 'W', 'L', 'W', 'W'].map((letter, i) => (
            <View key={i} style={[styles.letter, { backgroundColor: letter === 'L' ? colors['Red/red-500'] : colors['Green/green-500'] }]}>
              <AppText size={11} weight="bold" color={theme.text}>
                {letter}
              </AppText>
            </View>
          ))}
        </View>
        <View style={styles.note}>
          <AppText size={13} leading={18} color={theme.text}>
            Beat East River United on Saturday and you go 2nd. Kips Bay Athletic are 1 point clear at the top.
          </AppText>
        </View>
      </View>
      <View style={styles.split}>
        <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
          AROUND YOU
        </AppText>
        <Pressable onPress={() => router.push('/discover/competition-table')}>
          <AppText size={13} weight="semibold" color={theme.link}>
            See all 10
          </AppText>
        </Pressable>
      </View>
      {around.map((team) => (
        <View key={team.rank} style={[styles.around, team.you && styles.aroundYou]}>
          <AppText size={13} weight="semibold" color={theme.textSecondary} style={styles.aroundRank}>
            {team.rank}
          </AppText>
          <View style={[styles.crest28, { backgroundColor: team.color }]} />
          <View style={styles.flex}>
            <AppText size={14} weight="semibold" color={theme.text}>
              {team.name}
            </AppText>
            <View style={styles.formDots}>
              {team.form.map((bit, i) => (
                <View
                  key={i}
                  style={[
                    styles.formDot,
                    {
                      backgroundColor:
                        bit === 'g' ? colors['Green/green-500'] : bit === 'r' ? colors['Red/red-500'] : colors['Product/avatar-6'],
                    },
                  ]}
                />
              ))}
            </View>
          </View>
          <AppText size={18} weight="semibold" color={theme.text}>
            {team.pts}
          </AppText>
        </View>
      ))}
    </View>
  );
}

function Stats() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.body}>
      <RankList title="TOP SCORERS" people={scorers} />
      <RankList title="TOP ASSISTS" people={assists} />
    </View>
  );
}

function RankList({
  title,
  people,
}: {
  title: string;
  people: { letters: string; color: string; name: string; team: string; value: string; unit: string }[];
}) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.rankCard}>
      <AppText size={11} weight="semibold" color={theme.textSecondary} tracking={0.66}>
        {title}
      </AppText>
      {people.map((person) => (
        <View key={`${title}-${person.letters}-${person.value}`} style={styles.rankRow}>
          <View style={[styles.avatar34, { backgroundColor: person.color }]}>
            <AppText size={11} weight="bold" color={ink}>
              {person.letters}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText size={14} weight="semibold" color={theme.text}>
              {person.name}
            </AppText>
            <AppText size={12} color={theme.textSecondary}>
              {person.team}
            </AppText>
          </View>
          <AppText size={18} weight="semibold" color={theme.text}>
            {person.value}
          </AppText>
          <AppText size={12} color={theme.textSecondary} style={styles.unit}>
            {person.unit}
          </AppText>
        </View>
      ))}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 60 },
  header: { backgroundColor: '#0e1017', paddingTop: 62, paddingBottom: 18, paddingHorizontal: 20, gap: 18 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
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
  titles: { width: 250, gap: 0 },
  sport: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sportArt: { width: 28, height: 28 },
  stats: { flexDirection: 'row', gap: 8 },
  body: { paddingHorizontal: 20, paddingVertical: 18, gap: 18 },
  live: { borderRadius: 16, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, paddingHorizontal: 14, paddingVertical: 12, gap: 8 },
  liveTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  clock: {
    height: 20,
    paddingHorizontal: 7,
    borderRadius: 9999,
    backgroundColor: 'rgba(251,55,72,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  liveDot: { width: 5, height: 5, borderRadius: 9999, backgroundColor: colors['Red/red-500'] },
  score: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  swatch: { width: 22, height: 22, borderRadius: 6 },
  flex: { flex: 1 },
  split: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  fixture: { borderRadius: 16, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, paddingHorizontal: 14, paddingVertical: 12, gap: 2 },
  scorer: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: { width: 40, height: 40, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  table: { borderRadius: 16, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, overflow: 'hidden' },
  tableHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  you: { backgroundColor: 'rgba(51,92,255,0.16)' },
  rankCol: { width: 28 },
  teamCell: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  pip: { width: 18, height: 18, borderRadius: 5 },
  num: { width: 30, textAlign: 'right' },
  diff: { width: 40, textAlign: 'right' },
  pts: { width: 36, textAlign: 'right' },
  legend: { flexDirection: 'row', gap: 16 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 9999 },
  toggle: {
    width: 362,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 12,
    padding: 4,
    flexDirection: 'row',
    gap: 2,
  },
  toggleSide: { flex: 1, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  toggleOn: { flex: 1, height: 34, borderRadius: 9, backgroundColor: theme.accent, alignItems: 'center', justifyContent: 'center' },
  hero: { backgroundColor: colors['Blue/blue-500'], borderRadius: 20, padding: 18, gap: 14 },
  points: { alignItems: 'flex-end' },
  letters: { flexDirection: 'row', gap: 6 },
  letter: { width: 24, height: 24, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  note: { backgroundColor: 'rgba(14,16,23,0.22)', borderRadius: 12, padding: 12 },
  around: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  aroundYou: { borderColor: colors['Blue/blue-500'] },
  aroundRank: { width: 16 },
  crest28: { width: 28, height: 28, borderRadius: 8 },
  formDots: { flexDirection: 'row', gap: 3, marginTop: 4 },
  formDot: { width: 6, height: 6, borderRadius: 9999 },
  rankCard: { borderRadius: 16, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, paddingHorizontal: 14, paddingVertical: 6, gap: 0 },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  avatar34: { width: 34, height: 34, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  unit: { width: 48 },
});
}
