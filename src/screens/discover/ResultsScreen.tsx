import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import SearchIcon from '../../../assets/figma/icon-search-field.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';


const filters = ['Today', 'This weekend', 'Under 1 mi', 'Spots open', 'Free'];
const segments = ['All 0', 'Events 0', 'Teams 0', 'People 0'];

export function ResultsScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.bar}>
          <Pressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Back">
            <Back width={20} height={20} />
          </Pressable>
          <View style={styles.field}>
            <SearchIcon width={18} height={18} />
            <AppText size={15} weight="medium" color={theme.textTertiary} style={styles.query}>
              Search
            </AppText>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {filters.map((chip) => (
            <Pressable key={chip} style={styles.chip} onPress={() => router.push('/discover/filters')}>
              <AppText size={13} weight="semibold" color={theme.text}>
                {chip}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.segments}>
          {segments.map((label, index) => (
            <View key={label} style={[styles.segment, index === 0 && styles.segmentOn]}>
              <AppText size={13} weight="semibold" color={index === 0 ? theme.onAccent : theme.textSecondary}>
                {label}
              </AppText>
            </View>
          ))}
        </View>
        <AppText size={15} leading={22} color={theme.textSecondary}>
          No results yet
        </AppText>
      </ScrollView>
    </PhoneScreen>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  bar: { flexDirection: 'row', gap: 10, alignItems: 'center' },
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
  field: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: colors['Blue/blue-500'],
    boxShadow: '0px 0px 0px 4px rgba(51,92,255,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
  },
  query: { flex: 1 },
  chips: { gap: 8 },
  chip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segments: { height: 42, borderRadius: 12, backgroundColor: theme.surface, padding: 5, flexDirection: 'row' },
  segment: { flex: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  segmentOn: { backgroundColor: theme.accent },
  top: { borderRadius: 18, borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, padding: 16, gap: 14 },
  topMain: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    backgroundColor: 'rgba(24,27,37,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  art: { width: 24, height: 24 },
  flex: { flex: 1 },
  topFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  view: { height: 36, paddingHorizontal: 16, borderRadius: 9999, backgroundColor: theme.accent, alignItems: 'center', justifyContent: 'center' },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between' },
  rowCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
}
