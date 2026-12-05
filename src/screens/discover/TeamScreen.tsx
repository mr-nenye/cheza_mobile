import { useMemo } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import More from '../../../assets/figma/icon-more.svg';
import Share from '../../../assets/figma/icon-share-team.svg';
import Challenge from '../../../assets/figma/icon-challenge.svg';
import Chevron from '../../../assets/figma/icon-chevron-team.svg';
import Trophy from '../../../assets/figma/icon-trophy.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';
import { sportArt, teal } from './sports';

const cover = require('../../../assets/figma/team-cover.png');
const ink = colors['Neutral Colors/neutral 950'];

const form = [
  { letter: 'W', color: colors['Green/green-500'] },
  { letter: 'L', color: colors['Red/red-500'] },
  { letter: 'D', color: colors['Product/avatar-6'] },
  { letter: 'W', color: colors['Green/green-500'] },
  { letter: 'L', color: colors['Red/red-500'] },
];

import { useLocalSearchParams } from 'expo-router';
import { RecordDetail } from './RecordDetail';

export function TeamScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const { id } = useLocalSearchParams<{ id?: string }>();
  return <RecordDetail path={id ? `/teams/${id}` : null} />;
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
        <View style={styles.cover}>
          <Image source={cover} style={StyleSheet.absoluteFill} />
          <LinearGradient
            colors={[theme.scrim35, theme.scrim0, theme.scrim0, theme.canvas]}
            locations={[0, 0.35, 0.6, 1]}
            style={StyleSheet.absoluteFill}
          />
          <Pressable style={[styles.glass, styles.back]} onPress={() => router.back()} accessibilityLabel="Back">
            <Back width={20} height={20} />
          </Pressable>
          <View style={styles.tools}>
            <View style={styles.glass}>
              <More width={18} height={18} />
            </View>
            <View style={styles.glass}>
              <Share width={20} height={20} />
            </View>
          </View>
        </View>
        <View style={styles.identity}>
          <View style={styles.avatarRow}>
            <View style={styles.crest}>
              <AppText size={28} weight="bold" color={ink}>
                ERU
              </AppText>
              <View style={styles.sportBadge}>
                <Image source={sportArt.football} style={styles.sport} />
              </View>
            </View>
            <View style={styles.counts}>
              <Count value="16" label="Members" />
              <Count value="409" label="Followers" />
            </View>
          </View>
          <AppText size={28} weight="semibold" leading={34} tracking={-0.56} color={theme.text}>
            East River United
          </AppText>
          <AppText size={14} weight="medium" color={theme.textSoft}>
            Football · Long Island City · 1.4 mi
          </AppText>
          <AppText size={15} leading={22} color={theme.textSecondary}>
            Riverside regulars since 2019.
          </AppText>
          <View style={styles.actions}>
            <View style={styles.join}>
              <AppText size={15} weight="semibold" color={theme.onAccent}>
                Request to join
              </AppText>
            </View>
            <View style={styles.challenge}>
              <Challenge width={18} height={18} />
              <AppText size={15} weight="semibold" color={theme.text}>
                Challenge
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.sections}>
          <View style={styles.statRow}>
            <Stat value="5th" label="Position" />
            <Stat value="3-2-1" label="W-L-D" />
            <Stat value="16" label="Members" />
          </View>
          <AppText size={17} weight="semibold" leading={24} color={theme.text}>
            Next match
          </AppText>
          <Pressable style={styles.card} onPress={() => router.push('/discover/match')}>
            <View style={styles.flex}>
              <AppText size={15} weight="semibold" color={theme.text}>
                Bowery FC vs East River United
              </AppText>
              <AppText size={13} color={theme.textSecondary}>
                Sat, Oct 24 · 8:00 PM · McCarren Park
              </AppText>
            </View>
            <Chevron width={18} height={18} />
          </Pressable>
          <AppText size={17} weight="semibold" leading={24} color={theme.text}>
            Last 5
          </AppText>
          <View style={styles.form}>
            {form.map((item, i) => (
              <View key={i} style={[styles.formBox, { backgroundColor: item.color }]}>
                <AppText size={14} weight="bold" color={theme.text}>
                  {item.letter}
                </AppText>
              </View>
            ))}
          </View>
          <AppText size={17} weight="semibold" leading={24} color={theme.text}>
            Competition
          </AppText>
          <Pressable style={styles.card} onPress={() => router.push('/discover/competition')}>
            <View style={styles.trophy}>
              <Trophy width={18} height={18} />
            </View>
            <View style={styles.flex}>
              <AppText size={15} weight="medium" color={theme.text}>
                Hudson Sunday League
              </AppText>
              <AppText size={12} color={theme.textSecondary}>
                League · Round robin · 5th
              </AppText>
            </View>
            <Chevron width={18} height={18} />
          </Pressable>
          <View style={styles.split}>
            <AppText size={17} weight="semibold" leading={24} color={theme.text}>
              Squad
            </AppText>
            <AppText size={14} weight="medium" color={theme.textSecondary}>
              +14 more
            </AppText>
          </View>
          <View style={styles.list}>
            <Member letters="SO" color={teal} name="Sam Ortiz" handle="@samortiz" />
            <Member letters="LP" color={colors['Purple/purple-500']} name="Leo Park" handle="@leopark" />
          </View>
        </View>
      </ScrollView>
    </PhoneScreen>
  );
}

function Count({ value, label }: { value: string; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.count}>
      <AppText size={14} weight="semibold" color={theme.text}>
        {value}
      </AppText>
      <AppText size={14} weight="medium" color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.stat}>
      <AppText size={20} weight="semibold" leading={26} color={theme.text}>
        {value}
      </AppText>
      <AppText size={12} color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function Member({ letters, color, name, handle }: { letters: string; color: string; name: string; handle: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <Pressable style={styles.member} onPress={() => router.push('/discover/person')}>
      <View style={[styles.avatar, { backgroundColor: color }]}>
        <AppText size={11} weight="bold" color={theme.text}>
          {letters}
        </AppText>
      </View>
      <View style={styles.flex}>
        <AppText size={15} weight="medium" color={theme.text}>
          {name}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {handle}
        </AppText>
      </View>
      <Chevron width={18} height={18} />
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 60 },
  cover: { height: 300, backgroundColor: theme.surfaceMuted },
  glass: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    backgroundColor: 'rgba(14,16,23,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: { position: 'absolute', left: 16, top: 60 },
  tools: { position: 'absolute', left: 346, top: 60, gap: 8 },
  identity: { marginTop: -64, paddingHorizontal: 20, gap: 6 },
  avatarRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 10 },
  crest: {
    width: 104,
    height: 104,
    borderRadius: 30,
    backgroundColor: colors['Blue/blue-500'],
    borderWidth: 4,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sportBadge: {
    position: 'absolute',
    left: 69,
    top: 63,
    width: 40,
    height: 40,
    borderRadius: 9999,
    backgroundColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sport: { width: 24, height: 24 },
  counts: { flexDirection: 'row', gap: 16, paddingBottom: 10 },
  count: { flexDirection: 'row', gap: 6 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 10 },
  join: { flex: 1, height: 48, borderRadius: 9999, backgroundColor: theme.accent, alignItems: 'center', justifyContent: 'center' },
  challenge: {
    flex: 1,
    height: 48,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  sections: { paddingTop: 28, paddingHorizontal: 20, gap: 14 },
  statRow: { flexDirection: 'row', backgroundColor: theme.surface, borderRadius: 24, height: 71 },
  stat: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  card: { backgroundColor: theme.surface, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1, gap: 2 },
  form: { flexDirection: 'row', gap: 8 },
  formBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  trophy: { width: 36, height: 36, borderRadius: 9999, backgroundColor: theme.surfaceMuted, alignItems: 'center', justifyContent: 'center' },
  split: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  list: { backgroundColor: theme.surface, borderRadius: 24, overflow: 'hidden' },
  member: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  avatar: { width: 36, height: 36, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
});
}
