import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';
import { colors } from '../tokens';

type Props = {
  tabs: readonly string[];
  active: string;
  onChange?: (tab: string) => void;
  /** Hudson uses the full width. Rucker keeps a 24px gap from the left. */
  gap?: number;
};

/** Underline tabs. Competition uses Overview / Table / Fixtures / Stats. */
export function SegmentedTabs({ tabs, active, onChange, gap }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={[styles.bar, gap != null && { justifyContent: 'flex-start', gap }]}>
      {tabs.map((tab) => {
        const on = tab === active;
        return (
          <Pressable key={tab} onPress={() => onChange?.(tab)} style={styles.tab}>
            <View style={[styles.label, on && styles.labelOn]}>
              <AppText
                size={14}
                weight="semibold"
                color={on ? theme.text : theme.textSecondary}
              >
                {tab}
              </AppText>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  bar: {
    backgroundColor: '#0e1017',
    borderBottomWidth: 1,
    borderBottomColor: theme.surfaceMuted,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  tab: {
    height: 42,
    justifyContent: 'flex-end',
  },
  label: {
    paddingHorizontal: 2,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  labelOn: {
    borderBottomColor: colors['Blue/blue-500'],
  },
});
}
