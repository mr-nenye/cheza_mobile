import { useEffect, useRef, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Animated, StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { colors } from '../tokens';

export type OtpState = 'Filled' | 'Active' | 'Empty';

type Props = {
  State?: OtpState;
  digit?: string;
};

export function OtpCell({ State = 'Empty', digit = '' }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const active = State === 'Active';
  return (
    <View style={[styles.cell, active && styles.active]}>
      {State === 'Filled' ? <RollingDigit digit={digit} /> : null}
    </View>
  );
}

function RollingDigit({ digit }: { digit: string }) {
const theme = useTheme();
    const shift = useRef(new Animated.Value(16)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    shift.setValue(16);
    opacity.setValue(0);
    Animated.parallel([
      Animated.spring(shift, { toValue: 0, useNativeDriver: true, damping: 14, stiffness: 240 }),
      Animated.timing(opacity, { toValue: 1, duration: 140, useNativeDriver: true }),
    ]).start();
  }, [digit, opacity, shift]);
  return (
    <Animated.View style={{ opacity, transform: [{ translateY: shift }] }}>
      <AppText size={24} weight="semibold" color={theme.text}>
        {digit}
      </AppText>
    </Animated.View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  cell: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    borderColor: colors['Blue/blue-500'],
  },
});
}
