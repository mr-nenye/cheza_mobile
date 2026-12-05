import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';

export const profileLists = ['Saved', 'Visited', 'Lists'] as const;
export type ProfileList = (typeof profileLists)[number];

type Props = {
  active: ProfileList;
  onChange: (next: ProfileList) => void;
};

/** Saved / Visited / Lists. Switches the list under it without leaving the screen. */
export function ProfileListTabs({ active, onChange }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.row}>
      {profileLists.map((tab) => {
        const on = tab === active;
        return (
          <Pressable
            key={tab}
            onPress={() => onChange(tab)}
            style={[styles.tab, on ? styles.on : styles.off]}
          >
            <AppText
              size={13}
              weight="semibold"
              color={on ? theme.onAccent : theme.text}
            >
              {tab}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  tab: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  on: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  off: {
    backgroundColor: theme.surface,
    borderColor: theme.surfaceMuted,
  },
});
}
