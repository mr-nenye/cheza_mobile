import { useMemo } from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';
import { DigitRoll } from './motion';
import { colors } from '../tokens';

function SpotsLeft({ label }: { label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const match = label.match(/^(\d+)\s+(.*)$/);
  if (!match) {
    return (
      <AppText size={12} weight="semibold" color={colors['Orange/orange-500']}>
        {label}
      </AppText>
    );
  }
  return (
    <View style={styles.spotsRow}>
      <DigitRoll value={Number(match[1])} color={colors['Orange/orange-500']} size={12} />
      <AppText size={12} weight="semibold" color={colors['Orange/orange-500']}>
        {` ${match[2]}`}
      </AppText>
    </View>
  );
}

type Props = {
  icon: ImageSourcePropType;
  kind: string;
  kindColor: string;
  when: string;
  title: string;
  place: string;
  filled: number;
  total: number;
  fill: string;
  known: string;
  spots: string;
  onPress?: () => void;
};

/** Short-on-players theme.surface. Width 258, radius 18. */
export function SpotCard({
  icon,
  kind,
  kindColor,
  when,
  title,
  place,
  filled,
  total,
  fill,
  known,
  spots,
  onPress,
}: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.top}>
        <View style={styles.iconBox}>
          <Image source={icon} style={styles.icon} />
        </View>
        <View style={styles.meta}>
          <AppText size={12} weight="semibold" color={kindColor}>
            {kind}
          </AppText>
          <AppText size={12} color={theme.textSecondary}>
            {when}
          </AppText>
        </View>
      </View>
      <View>
        <AppText size={16} weight="semibold" leading={22} color={theme.text}>
          {title}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {place}
        </AppText>
      </View>
      <View style={styles.bars}>
        {Array.from({ length: total }, (_, i) => (
          <View
            key={i}
            style={[
              styles.bar,
              i < filled
                ? { backgroundColor: fill, borderColor: fill }
                : { backgroundColor: 'transparent', borderColor: colors['Product/avatar-6'] },
            ]}
          />
        ))}
      </View>
      <View style={styles.footer}>
        <AppText size={12} color={theme.textSecondary}>
          {known}
        </AppText>
        <SpotsLeft label={spots} />
      </View>
      <View style={styles.join}>
        <AppText size={14} weight="semibold" color={theme.onAccent}>
          Join
        </AppText>
      </View>
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  card: {
    width: 258,
    borderRadius: 18,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    padding: 14,
    gap: 14,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 26,
    height: 26,
  },
  meta: {
    flex: 1,
  },
  bars: {
    flexDirection: 'row',
    gap: 3,
  },
  bar: {
    flex: 1,
    height: 6,
    borderRadius: 9999,
    borderWidth: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spotsRow: { flexDirection: 'row', alignItems: 'center' },
  join: {
    height: 40,
    borderRadius: 9999,
    backgroundColor: theme.accent,
    borderWidth: 1,
    borderColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
