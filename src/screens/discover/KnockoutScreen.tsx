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


type Fixture = {
  left: string;
  leftColor: string;
  score: string;
  status: string;
  right: string;
  rightColor: string;
  leftWin?: boolean;
  rightWin?: boolean;
  live?: boolean;
};

const rounds: { title: string; rows: Fixture[] }[] = [
  {
    title: 'Round of 16',
    rows: [
      { left: 'Pier 2', leftColor: colors['Orange/orange-500'], score: '62–51', status: 'FT', right: 'Inwood Hoops', rightColor: colors['Sky/sky-500'], leftWin: true },
      { left: 'Harlem Heat', leftColor: colors['Red/red-500'], score: '58–60', status: 'FT', right: 'Astoria Aces', rightColor: '#22d3bb', rightWin: true },
      { left: 'Bed-Stuy', leftColor: colors['Yellow/yellow-500'], score: '54–48', status: 'LIVE Q3 4:12', right: 'Flatbush Five', rightColor: colors['Purple/purple-500'], leftWin: true, live: true },
      { left: 'Bronx Bombers', leftColor: colors['Orange/orange-500'], score: '71–66', status: 'FT · OT', right: 'Red Hook Rims', rightColor: colors['Red/red-500'], leftWin: true },
      { left: 'Uptown Kings', leftColor: colors['Green/green-500'], score: '49–55', status: 'FT', right: 'Sunset Park', rightColor: colors['Orange/orange-500'], rightWin: true },
      { left: 'Bushwick', leftColor: colors['Yellow/yellow-500'], score: '64–57', status: 'FT', right: 'Mott Haven', rightColor: colors['Sky/sky-500'], leftWin: true },
      { left: 'Chelsea Piers', leftColor: colors['Blue/blue-500'], score: '52–68', status: 'FT', right: 'Crown Heights', rightColor: colors['Red/red-500'], rightWin: true },
      { left: 'Rockaway', leftColor: colors['Green/green-500'], score: '59–61', status: 'FT', right: 'LES Lions', rightColor: colors['Purple/purple-500'], rightWin: true },
    ],
  },
  {
    title: 'Quarter-finals',
    rows: [
      { left: 'Pier 2', leftColor: colors['Orange/orange-500'], score: 'vs', status: 'Sat 3:00 PM', right: 'Astoria Aces', rightColor: '#22d3bb', leftWin: true, rightWin: true },
      { left: 'TBD', leftColor: colors['Product/avatar-6'], score: 'vs', status: 'Sun 1:00 PM', right: 'Bronx Bombers', rightColor: colors['Orange/orange-500'], leftWin: true, rightWin: true },
      { left: 'Sunset Park', leftColor: colors['Orange/orange-500'], score: '44–50', status: 'FT', right: 'Bushwick', rightColor: colors['Yellow/yellow-500'], rightWin: true },
      { left: 'Crown Heights', leftColor: colors['Red/red-500'], score: 'vs', status: 'Sat 5:00 PM', right: 'LES Lions', rightColor: colors['Purple/purple-500'], leftWin: true, rightWin: true },
    ],
  },
  {
    title: 'Semi-finals',
    rows: [
      { left: 'TBD', leftColor: colors['Product/avatar-6'], score: 'vs', status: 'Nov 1', right: 'TBD', rightColor: colors['Product/avatar-6'], leftWin: true, rightWin: true },
      { left: 'Bushwick', leftColor: colors['Yellow/yellow-500'], score: 'vs', status: 'Nov 1', right: 'TBD', rightColor: colors['Product/avatar-6'], leftWin: true, rightWin: true },
    ],
  },
  {
    title: 'Final',
    rows: [{ left: 'TBD', leftColor: colors['Product/avatar-6'], score: 'vs', status: 'Nov 2 · 6 PM', right: 'TBD', rightColor: colors['Product/avatar-6'], leftWin: true, rightWin: true }],
  },
  {
    title: '3rd place',
    rows: [{ left: 'TBD', leftColor: colors['Product/avatar-6'], score: 'vs', status: 'Nov 2 · 4 PM', right: 'TBD', rightColor: colors['Product/avatar-6'], leftWin: true, rightWin: true }],
  },
];

import { useLocalSearchParams } from 'expo-router';
import { RecordDetail } from './RecordDetail';

export function KnockoutScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const { id } = useLocalSearchParams<{ id?: string }>();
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
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Back">
            <Back width={20} height={20} />
          </Pressable>
          <View style={styles.titles}>
            <AppText size={12} color={theme.textSecondary}>
              16 teams · Quarter-finals
            </AppText>
            <AppText size={20} weight="semibold" leading={26} color={theme.text}>
              Rucker Fall Cup
            </AppText>
          </View>
          <View style={styles.sport}>
            <Image source={sportArt.basketball} style={styles.art} />
          </View>
        </View>
        <SegmentedTabs
          tabs={['Overview', 'Fixtures', 'Bracket']}
          active="Fixtures"
          gap={24}
          onChange={(tab) => {
            if (tab === 'Bracket') router.push('/discover/bracket-live');
            if (tab === 'Overview') router.push('/discover/competition');
          }}
        />
        <View style={styles.body}>
          {rounds.map((round) => (
            <View key={round.title} style={styles.round}>
              <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
                {round.title.toUpperCase()}
              </AppText>
              <View style={styles.card}>
                {round.rows.map((row, index) => (
                  <View key={row.left + row.right + row.status} style={[styles.row, index > 0 && styles.line]}>
                    <View style={styles.side}>
                      <AppText size={13} weight="medium" color={row.leftWin ? theme.text : theme.textSecondary} numberOfLines={1}>
                        {row.left}
                      </AppText>
                      <View style={[styles.pip, { backgroundColor: row.leftColor }]} />
                    </View>
                    <View style={styles.center}>
                      <AppText size={15} weight="bold" color={row.live ? livePink : theme.text}>
                        {row.score}
                      </AppText>
                      <AppText size={10} weight="semibold" color={row.live ? livePink : theme.textSecondary}>
                        {row.status}
                      </AppText>
                    </View>
                    <View style={styles.sideRight}>
                      <View style={[styles.pip, { backgroundColor: row.rightColor }]} />
                      <AppText size={13} weight="medium" color={row.rightWin ? theme.text : theme.textSecondary} numberOfLines={1}>
                        {row.right}
                      </AppText>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </PhoneScreen>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 40 },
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
  body: { paddingHorizontal: 20, paddingVertical: 18, gap: 18 },
  round: { gap: 8 },
  card: { backgroundColor: theme.surface, borderWidth: 1, borderColor: theme.surfaceMuted, borderRadius: 16, overflow: 'hidden' },
  row: { height: 55, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  line: { borderTopWidth: 1, borderTopColor: theme.surfaceMuted },
  side: { width: 126, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 8 },
  sideRight: { width: 126, flexDirection: 'row', alignItems: 'center', gap: 8 },
  center: { width: 64, alignItems: 'center' },
  pip: { width: 18, height: 18, borderRadius: 5, borderWidth: 1, borderStyle: 'dashed', borderColor: colors['Product/avatar-6'] },
});
}
