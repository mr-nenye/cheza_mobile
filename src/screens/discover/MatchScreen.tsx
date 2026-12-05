import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import More from '../../../assets/figma/icon-more.svg';
import Directions from '../../../assets/figma/icon-directions.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';
import { livePink } from './sports';

const map = require('../../../assets/figma/event-map.png');

export type MatchTab = 'Form' | 'Lineup' | 'Info' | 'Live';

const ink = colors['Neutral Colors/neutral 950'];

const matchHref = {
  Form: '/discover/match',
  Lineup: '/discover/lineup',
  Info: '/discover/match-info',
  Live: '/discover/live',
} as const;

const lineup = [
  { n: '1', name: 'Jordan Lee', status: 'Available' },
  { n: '4', name: 'Maya Reyes', status: 'Available' },
  { n: '5', name: 'Nia Brooks', status: 'Available' },
  { n: '3', name: 'Sam Ortiz', status: 'Doubtful' },
  { n: '8', name: 'Dre Walker', status: 'Available' },
  { n: '10', name: 'Kofi Mensah', status: 'Suspended' },
  { n: '9', name: 'Ari Cohen', status: 'Available' },
];

const timeline = [
  { min: "90'+5'", name: 'Serge Aurier', kind: 'Yellow Card' },
  { min: "65'", name: 'Obi Chukwu', kind: 'Goal' },
  { min: "41'", name: 'Chucks Eze', kind: 'Goal' },
  { min: "40'", name: 'Kareem Adeyemi', kind: 'Yellow Card' },
  { min: "39'", name: 'Mohamed Sani', kind: 'Goal' },
  { min: "32'", name: 'Ufo Obong', kind: 'Yellow Card' },
  { min: "30'", name: 'Taiwo Awoniyi', kind: 'Michael Adenife' },
  { min: "24'", name: 'Austin Akpan', kind: 'Author Nweke' },
];

import { useLocalSearchParams } from 'expo-router';
import { RecordDetail } from './RecordDetail';

export function MatchScreen({ tab = 'Form' }: { tab?: MatchTab }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const { id } = useLocalSearchParams<{ id?: string }>();
  void tab;
  return <RecordDetail path={id ? `/matches/${id}` : null} />;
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
  const live = tab === 'Live';
  const tabs = live ? (['Timeline', 'Form', 'Lineup', 'Table', 'Info'] as const) : (['Form', 'Lineup', 'Table', 'Info'] as const);
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { backgroundColor: live ? 'rgba(251,55,72,0.14)' : 'rgba(31,193,107,0.14)' }]}>
          <View style={styles.tools}>
            <Pressable style={styles.glass} onPress={() => router.back()} accessibilityLabel="Back">
              <Back width={20} height={20} />
            </Pressable>
            <AppText size={11} weight="semibold" color={theme.textSoft} tracking={0.88} align="center" style={styles.kicker}>
              HUDSON SUNDAY LEAGUE · MATCHDAY 7
            </AppText>
            <View style={styles.glass}>
              <More width={18} height={18} />
            </View>
          </View>
          <View style={styles.pill}>
            <View style={[styles.dot, { backgroundColor: live ? colors['Red/red-500'] : colors['Green/green-500'] }]} />
            <AppText size={12} weight="semibold" color={theme.text} tracking={0.48}>
              {live ? 'LIVE 67′' : 'KICKS OFF IN 1D 04:11:53'}
            </AppText>
          </View>
          <View style={styles.crests}>
            <Crest mark={live ? 'KBA' : 'BFC'} name={live ? 'Kips Bay Athletic' : 'Bowery FC'} meta={live ? '1st · 16 pts' : '3rd · 15 pts'} color={live ? colors['Yellow/yellow-500'] : colors['Green/green-500']} markColor={ink} spin="-4deg" />
            {live ? (
              <AppText size={34} weight="bold" leading={40} tracking={-0.68} color={theme.text}>
                2 : 1
              </AppText>
            ) : (
              <AppText size={34} weight="bold" leading={40} tracking={-0.68} color={theme.text}>
                VS
              </AppText>
            )}
            <Crest mark={live ? 'HL' : 'ERU'} name={live ? 'Harlem Lions' : 'East River United'} meta={live ? '7th · 7 pts' : '5th · 10 pts'} color={live ? colors['Red/red-500'] : colors['Blue/blue-500']} markColor={theme.text} spin="4deg" />
          </View>
          <View style={styles.meta}>
            <Meta value={live ? '5:30 PM' : '8:00 PM'} label={live ? 'Fri, Oct 23' : 'Sat, Oct 24'} />
            <Meta value={live ? '2.0 mi' : '1.2 mi'} label={live ? 'Pier 40 Turf' : 'McCarren Park'} />
            <Meta value={live ? '17°C' : '16°C'} label={live ? 'Cloudy · 10% rain' : 'Clear · 0% rain'} />
          </View>
        </View>
        <View style={styles.tabs}>
          {tabs.map((name) => {
            const on = (live && name === 'Timeline' && tab === 'Live') || name === tab;
            return (
              <Pressable
                key={name}
                onPress={() => {
                  if (name === 'Table') router.push('/discover/competition-table');
                  else if (name === 'Timeline') router.push(matchHref.Live);
                  else if (name in matchHref) router.push(matchHref[name as keyof typeof matchHref]);
                }}
                style={[styles.tab, on && styles.tabOn]}
              >
                <AppText size={14} weight="semibold" color={on ? theme.text : theme.textSecondary}>
                  {name}
                </AppText>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.body}>
          {tab === 'Form' ? <FormBody /> : null}
          {tab === 'Lineup' ? <LineupBody /> : null}
          {tab === 'Info' ? <InfoBody /> : null}
          {tab === 'Live' ? <LiveBody /> : null}
        </View>
      </ScrollView>
      <LinearGradient colors={[theme.scrim0, theme.canvas]} locations={[0, 0.45]} style={styles.fade}>
        <View style={styles.directions}>
          <Directions width={18} height={18} />
          <AppText size={16} weight="semibold" color={theme.ink}>
            {live ? 'Get directions · 2.0 mi' : 'Get directions · 1.2 mi'}
          </AppText>
        </View>
      </LinearGradient>
    </PhoneScreen>
  );
}

function Crest({
  mark,
  name,
  meta,
  color,
  markColor,
  spin,
}: {
  mark: string;
  name: string;
  meta: string;
  color: string;
  markColor: string;
  spin: string;
}) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.side}>
      <View style={[styles.crest, { backgroundColor: color, transform: [{ rotate: spin }] }]}>
        <AppText size={22} weight="bold" color={markColor}>
          {mark}
        </AppText>
      </View>
      <AppText size={15} weight="semibold" color={theme.text} align="center">
        {name}
      </AppText>
      <AppText size={11} color={theme.textSoft} align="center">
        {meta}
      </AppText>
    </View>
  );
}

function Meta({ value, label }: { value: string; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.metaCell}>
      <AppText size={13} weight="semibold" color={theme.text}>
        {value}
      </AppText>
      <AppText size={11} color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function FormBody() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <>
      <View style={styles.pair}>
        <FormCard title="BOWERY FC" rate="2.5" letters={['W', 'W', 'L', 'W', 'W']} record="5W 0D 1L this season" />
        <FormCard title="EAST RIVER UNITED" rate="1.7" letters={['W', 'L', 'D', 'W', 'L']} record="3W 1D 2L this season" />
      </View>
      <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
        HEAD TO HEAD · 6 MEETINGS
      </AppText>
      <View style={styles.h2h}>
        <H2h value="3" label="Bowery FC wins" />
        <H2h value="1" label="Draws" />
        <H2h value="2" label="East River United wins" />
      </View>
      <Meeting date="Aug 30" comp="Hudson Sunday League" score="2–1" />
      <Meeting date="Jun 14" comp="Friendly" score="1–1" />
      <Meeting date="May 3" comp="Spring Cup" score="0–2" />
    </>
  );
}

function FormCard({ title, rate, letters, record }: { title: string; rate: string; letters: string[]; record: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.formCard}>
      <AppText size={10} weight="semibold" color={theme.textSecondary} tracking={0.6}>
        {title}
      </AppText>
      <AppText size={22} weight="semibold" color={theme.text}>
        {rate}
      </AppText>
      <AppText size={11} color={theme.textSecondary}>
        pts / game
      </AppText>
      <View style={styles.letters}>
        {letters.map((letter, i) => (
          <View
            key={i}
            style={[
              styles.letter,
              {
                backgroundColor:
                  letter === 'W' ? colors['Green/green-500'] : letter === 'L' ? colors['Red/red-500'] : colors['Product/avatar-6'],
              },
            ]}
          >
            <AppText size={11} weight="bold" color={theme.text}>
              {letter}
            </AppText>
          </View>
        ))}
      </View>
      <AppText size={11} color={theme.textSecondary}>
        {record}
      </AppText>
    </View>
  );
}

function H2h({ value, label }: { value: string; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.h2hCell}>
      <AppText size={22} weight="semibold" color={theme.text}>
        {value}
      </AppText>
      <AppText size={11} color={theme.textSecondary} align="center">
        {label}
      </AppText>
    </View>
  );
}

function Meeting({ date, comp, score }: { date: string; comp: string; score: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.meeting}>
      <View>
        <AppText size={13} weight="semibold" color={theme.text}>
          {date}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {comp}
        </AppText>
      </View>
      <AppText size={15} weight="bold" color={theme.text}>
        {score}
      </AppText>
    </View>
  );
}

function LineupBody() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <>
      <View style={styles.lineHead}>
        <AppText size={15} weight="semibold" color={theme.text}>
          Bowery FC
        </AppText>
        <AppText size={13} color={theme.textSecondary}>
          1-3-2-1 · 7/7
        </AppText>
      </View>
      {lineup.map((player) => (
        <View key={player.n} style={styles.player}>
          <AppText size={13} weight="semibold" color={theme.textSecondary} style={styles.num}>
            {player.n}
          </AppText>
          <AppText size={14} weight="medium" color={theme.text} style={styles.flex}>
            {player.name}
          </AppText>
          <AppText
            size={12}
            weight="semibold"
            color={player.status === 'Available' ? colors['Green/green-500'] : player.status === 'Doubtful' ? colors['Yellow/yellow-500'] : colors['Red/red-500']}
          >
            {player.status}
          </AppText>
        </View>
      ))}
    </>
  );
}

function InfoBody() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <>
      <View style={styles.map}>
        <Image source={map} style={StyleSheet.absoluteFill} />
        <View style={styles.pin} />
        <View style={styles.mapLabel}>
          <AppText size={12} weight="semibold" color={theme.text}>
            McCarren Park · Field 3 · Williamsburg
          </AppText>
        </View>
      </View>
      <View style={styles.facts}>
        <Fact label="Format" value="Football · 7-a-side" />
        <Fact label="Duration" value="2 × 30 min" line />
        <Fact label="Referee" value="Dana Whitfield" line />
        <Fact label="Substitutions" value="Rolling, unlimited" line />
      </View>
    </>
  );
}

function Fact({ label, value, line }: { label: string; value: string; line?: boolean }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  return (
    <View style={[styles.fact, line && styles.factLine]}>
      <AppText size={13} color={theme.textSecondary}>
        {label}
      </AppText>
      <AppText size={13} weight="medium" color={theme.text}>
        {value}
      </AppText>
    </View>
  );
}

function LiveBody() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <>
      {timeline.map((event) => (
        <View key={event.min + event.name} style={styles.event}>
          <AppText size={13} weight="semibold" color={livePink} style={styles.min}>
            {event.min}
          </AppText>
          <View style={styles.flex}>
            <AppText size={14} weight="semibold" color={theme.text}>
              {event.name}
            </AppText>
            <AppText size={12} color={theme.textSecondary}>
              {event.kind}
            </AppText>
          </View>
        </View>
      ))}
    </>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 140 },
  hero: { paddingTop: 62, paddingBottom: 20, paddingHorizontal: 20, gap: 18, alignItems: 'center' },
  tools: { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%' },
  glass: {
    width: 44,
    height: 44,
    borderRadius: 9999,
    backgroundColor: 'rgba(14,16,23,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kicker: { flex: 1 },
  pill: {
    height: 28,
    borderRadius: 9999,
    backgroundColor: 'rgba(14,16,23,0.5)',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: { width: 6, height: 6, borderRadius: 9999 },
  crests: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  side: { width: 140, alignItems: 'center', gap: 6 },
  crest: { width: 84, height: 84, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  meta: { flexDirection: 'row', backgroundColor: 'rgba(14,16,23,0.5)', borderRadius: 14, width: '100%', height: 52 },
  metaCell: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  tabs: {
    height: 43,
    borderBottomWidth: 1,
    borderBottomColor: theme.surfaceMuted,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  tab: { paddingHorizontal: 2, paddingVertical: 12, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabOn: { borderBottomColor: colors['Blue/blue-500'] },
  body: { paddingHorizontal: 20, paddingVertical: 18, gap: 12 },
  pair: { flexDirection: 'row', gap: 8 },
  formCard: { flex: 1, height: 132, borderRadius: 16, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, padding: 14, gap: 4 },
  letters: { flexDirection: 'row', gap: 4 },
  letter: { width: 18, height: 18, borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  h2h: { flexDirection: 'row', gap: 8 },
  h2hCell: { flex: 1, alignItems: 'center', gap: 2 },
  meeting: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lineHead: { flexDirection: 'row', justifyContent: 'space-between' },
  player: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  num: { width: 20 },
  flex: { flex: 1 },
  map: { height: 172, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface },
  pin: {
    position: 'absolute',
    left: 169,
    top: 67,
    width: 24,
    height: 24,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
    borderWidth: 3,
    borderColor: theme.paper,
    boxShadow: '0px 0px 0px 8px rgba(51,92,255,0.25)',
  },
  mapLabel: {
    position: 'absolute',
    left: 10,
    top: 134,
    height: 26,
    borderRadius: 8,
    backgroundColor: 'rgba(14,16,23,0.8)',
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  facts: { borderRadius: 16, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, paddingHorizontal: 14 },
  fact: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 13 },
  factLine: { borderTopWidth: 1, borderTopColor: theme.surfaceMuted },
  event: { flexDirection: 'row', gap: 12, paddingVertical: 8 },
  min: { width: 52 },
  fade: {
    position: 'absolute',
    left: 0,
    top: 748,
    width: 402,
    height: 126,
    paddingTop: 40,
    paddingBottom: 34,
    alignItems: 'center',
  },
  directions: {
    height: 52,
    borderRadius: 9999,
    backgroundColor: theme.paper,
    borderWidth: theme.name === 'light' ? 1 : 0,
    borderColor: theme.text,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
}
