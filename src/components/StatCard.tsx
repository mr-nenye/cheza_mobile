import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';

type Props = {
  value: string;
  label: string;
  valueColor?: string;
};

/** Compact stat used on competition overview (Rank, Wins, Losses, Draws). */
export function StatCard({ value, label, valueColor }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  const ink = valueColor ?? theme.text;
    return (
    <View style={styles.card}>
      <AppText size={22} weight="semibold" leading={28} color={ink}>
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
  card: {
    flex: 1,
    height: 64,
    borderRadius: 12,
    backgroundColor: theme.surface,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 2,
  },
});
}
