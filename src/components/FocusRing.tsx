import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '../tokens';
import type { ChezaTheme } from '../theme';

/** 4px focus ring from shadow 0 0 0 4px rgba(51,92,255,0.16). RN has no spread, so the ring is a sibling layer. */
export function FocusRing({
  focused,
  children,
  radius: ringRadius = 12,
  style,
}: {
  focused?: boolean;
  children: ReactNode;
  radius?: number;
  style?: ViewStyle;
}) {
  return (
    <View style={[styles.wrap, style]}>
      {focused ? (
        <View
          pointerEvents="none"
          style={[
            styles.ring,
            { borderRadius: ringRadius + 4 },
          ]}
        />
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'stretch',
  },
  ring: {
    position: 'absolute',
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderWidth: 4,
    borderColor: 'rgba(51,92,255,0.16)',
  },
});

export function fieldPalette(theme: ChezaTheme) {
  const dark = theme.name === 'dark';
  return {
    label: dark ? colors['Neutral/slate-200'] : theme.textSecondary,
    fill: theme.surface,
    border: theme.border,
    focus: colors['Blue/blue-500'],
    value: theme.text,
    toggle: dark ? colors['Neutral/slate-400'] : theme.textTertiary,
    radius: 12,
  };
}
