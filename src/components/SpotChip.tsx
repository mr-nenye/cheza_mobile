import { ReactNode, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Image, ImageSourcePropType, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText } from './AppText';

type Props = {
  label: string;
  icon?: ImageSourcePropType;
  selected?: boolean;
  onPress?: () => void;
};

/** Horizontal sport filter chip from Discover. */
export function SpotChip({ label, icon, selected = false, onPress }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected ? styles.selected : styles.idle,
        icon ? styles.withIcon : styles.noIcon,
      ]}
    >
      {icon ? <Image source={icon} style={styles.icon} /> : null}
      <AppText
        size={13}
        weight="semibold"
        color={selected ? theme.onAccent : theme.text}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  chip: {
    height: 36,
    borderRadius: 9999,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  selected: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  idle: {
    backgroundColor: theme.surface,
    borderColor: theme.surfaceMuted,
  },
  withIcon: {
    paddingLeft: 8,
    paddingRight: 14,
  },
  noIcon: {
    paddingHorizontal: 14,
  },
  icon: {
    width: 20,
    height: 20,
  },
});
}

export function ChipRow({ children }: { children: ReactNode }) {
const theme = useTheme();
    return (
    <View style={row.clip}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={row.row}>
        {children}
      </ScrollView>
      <LinearGradient
        pointerEvents="none"
        colors={[theme.scrim0, theme.canvas]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={row.fade}
      />
    </View>
  );
}

const row = StyleSheet.create({
  clip: {
    height: 36,
    width: 402,
    marginLeft: -20,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 20,
    paddingRight: 48,
  },
  fade: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 36,
  },
});
