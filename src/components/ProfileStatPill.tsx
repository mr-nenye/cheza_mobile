import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';

type Props = {
  value: string;
  label: string;
};

/**
 * Profile/Stat pill. The Saved / Visited / Followers row on 07 Profile is a
 * hidden layer, so screens do not render this.
 */
export function ProfileStatPill({ value, label }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.pill}>
      <AppText size={13} weight="semibold" color={theme.text}>
        {value}
      </AppText>
      <AppText size={13} weight="medium" color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  pill: {
    height: 40,
    borderRadius: 9999,
    backgroundColor: theme.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
});
}
