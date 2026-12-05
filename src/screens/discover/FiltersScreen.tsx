import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../../theme';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import SearchIcon from '../../../assets/figma/icon-search-field.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';


const chips = [
  { label: 'Today', on: false },
  { label: 'This weekend', on: true },
  { label: 'Under 1 mi', on: false },
  { label: 'Spots open', on: false },
  { label: 'Free', on: true },
];

export function FiltersScreen() {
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
            <AppText size={15} weight="medium" color={theme.textTertiary} numberOfLines={1} style={styles.placeholder}>
              Sports, venues, teams, people
            </AppText>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {chips.map((chip) => (
            <View key={chip.label} style={[styles.chip, chip.on ? styles.chipOn : styles.chipOff]}>
              <AppText size={13} weight="semibold" color={chip.on ? theme.onAccent : theme.text}>
                {chip.label}
              </AppText>
            </View>
          ))}
        </ScrollView>
        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
              MATCHING EVENTS
            </AppText>
            <AppText size={12} color={theme.textTertiary}>
              0
            </AppText>
          </View>
          <AppText size={14} leading={20} color={theme.textSecondary}>
            No matching events
          </AppText>
        </View>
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
  placeholder: { flex: 1 },
  chips: { gap: 8 },
  chip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: theme.accent, borderColor: theme.accent },
  chipOff: { backgroundColor: theme.surface, borderColor: theme.surfaceMuted },
  section: { paddingTop: 8, gap: 8 },
  sectionHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    paddingVertical: 4,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 10 },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    backgroundColor: 'rgba(24,27,37,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  art: { width: 24, height: 24 },
  copy: { flex: 1, gap: 2 },
});
}
