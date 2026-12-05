import { useMemo } from 'react';
import { Image, ImageSourcePropType, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import More from '../../../assets/figma/icon-more.svg';
import Share from '../../../assets/figma/icon-share-team.svg';
import Invite from '../../../assets/figma/icon-invite.svg';
import Chevron from '../../../assets/figma/icon-chevron-16.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';
import { sportArt } from './sports';

const cover = require('../../../assets/figma/person-cover.png');

const going = [
  { when: 'Today, 6:00 PM', title: 'Friday Night Run', place: 'Pier 2 Courts', href: '/discover/event' as const },
  { when: 'Tomorrow, 8:00 PM', title: 'Bowery FC vs East River United', place: 'McCarren Park', href: '/discover/match' as const },
  { when: 'Tomorrow, 3:00 PM', title: 'Rucker Fall Cup quarter-final', place: 'Holcombe Rucker Park', href: '/discover/bracket-live' as const },
  { when: 'Sunday, 8:00 AM', title: 'Sunrise 5s', place: 'East River Park', href: '/discover/event-joined' as const },
];

import { useLocalSearchParams } from 'expo-router';
import { RecordDetail } from './RecordDetail';

export function PersonScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const { id } = useLocalSearchParams<{ id?: string }>();
  return <RecordDetail path={id ? `/people/${id}` : null} />;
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
            <View style={styles.avatar}>
              <AppText size={32} weight="bold" color={theme.text}>
                MR
              </AppText>
            </View>
            <View style={styles.counts}>
              <Count value="91" label="Following" />
              <Count value="174" label="Followers" />
            </View>
          </View>
          <AppText size={28} weight="semibold" leading={34} tracking={-0.56} color={theme.text}>
            Maya Reyes
          </AppText>
          <AppText size={14} weight="medium" color={theme.textSoft}>
            @mayaplays · 0.4 mi
          </AppText>
          <AppText size={15} leading={22} color={theme.textSecondary}>
            Midfielder. Sunday runs at Pier 2.
          </AppText>
          <View style={styles.chips}>
            <Chip icon={sportArt.football} label="Football" />
            <Chip icon={sportArt.basketball} label="Basketball" />
          </View>
          <View style={styles.actions}>
            <View style={styles.follow}>
              <AppText size={15} weight="semibold" color={theme.onAccent}>
                Follow
              </AppText>
            </View>
            <View style={styles.invite}>
              <Invite width={18} height={18} />
              <AppText size={15} weight="semibold" color={theme.text}>
                Invite to play
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.sections}>
          <View style={styles.statRow}>
            <Stat value="42" label="Games" />
            <Stat value="27" label="Wins" />
            <Stat value="64%" label="Win rate" />
            <Stat value="6" label="Mutual" />
          </View>
          <View style={styles.split}>
            <AppText size={17} weight="semibold" leading={24} color={theme.text}>
              Going to
            </AppText>
            <AppText size={14} weight="medium" color={theme.textSecondary}>
              See all
            </AppText>
          </View>
          {going.map((item) => (
            <Pressable key={item.title} style={styles.card} onPress={() => router.push(item.href)}>
              <View style={styles.flex}>
                <AppText size={12} color={colors['Blue/blue-500']}>
                  Upcoming · {item.when}
                </AppText>
                <AppText size={15} weight="semibold" color={theme.text}>
                  {item.title}
                </AppText>
                <AppText size={12} color={theme.textSecondary}>
                  {item.place}
                </AppText>
              </View>
              <Chevron width={16} height={16} />
            </Pressable>
          ))}
          <View style={styles.split}>
            <AppText size={17} weight="semibold" leading={24} color={theme.text}>
              Teams
            </AppText>
            <AppText size={14} weight="medium" color={theme.textSecondary}>
              See all
            </AppText>
          </View>
          <Pressable style={styles.team} onPress={() => router.push('/discover/team')}>
            <View style={[styles.crest, { backgroundColor: colors['Green/green-500'] }]}>
              <AppText size={12} weight="bold" color={colors['Neutral Colors/neutral 950']}>
                BFC
              </AppText>
            </View>
            <View style={styles.flex}>
              <AppText size={15} weight="medium" color={theme.text}>
                Bowery FC
              </AppText>
              <AppText size={12} color={theme.textSecondary}>
                Football · Lower East Side
              </AppText>
            </View>
            <Chevron width={16} height={16} />
          </Pressable>
          <View style={styles.team}>
            <View style={[styles.crest, { backgroundColor: colors['Orange/orange-500'] }]}>
              <AppText size={12} weight="bold" color={colors['Neutral Colors/neutral 950']}>
                P2B
              </AppText>
            </View>
            <View style={styles.flex}>
              <AppText size={15} weight="medium" color={theme.text}>
                Pier 2 Ballers
              </AppText>
              <AppText size={12} color={theme.textSecondary}>
                Basketball · DUMBO
              </AppText>
            </View>
            <Chevron width={16} height={16} />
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

function Chip({ icon, label }: { icon: ImageSourcePropType; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.chip}>
      <Image source={icon} style={styles.chipIcon} />
      <AppText size={13} weight="semibold" color={theme.text}>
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
      <AppText size={18} weight="semibold" color={theme.text}>
        {value}
      </AppText>
      <AppText size={11} color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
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
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 9999,
    backgroundColor: colors['Orange/orange-500'],
    borderWidth: 4,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counts: { flexDirection: 'row', gap: 16, paddingBottom: 10 },
  count: { flexDirection: 'row', gap: 6 },
  chips: { flexDirection: 'row', gap: 8, marginTop: 8 },
  chip: {
    height: 32,
    borderRadius: 9999,
    backgroundColor: theme.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 6,
    paddingRight: 12,
  },
  chipIcon: { width: 22, height: 22 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  follow: { flex: 1, height: 48, borderRadius: 9999, backgroundColor: theme.accent, alignItems: 'center', justifyContent: 'center' },
  invite: {
    flex: 1,
    height: 48,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  sections: { paddingTop: 28, paddingHorizontal: 20, gap: 12 },
  statRow: { flexDirection: 'row', backgroundColor: theme.surface, borderRadius: 24, paddingVertical: 14 },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  split: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  card: { backgroundColor: theme.surface, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1, gap: 2 },
  team: { backgroundColor: theme.surface, borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  crest: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
}
