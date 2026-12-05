import { ReactNode, useEffect, useRef, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Animated, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AppText } from './AppText';
import { colors } from '../tokens';

export function tap(kind: 'light' | 'select' | 'success' = 'light') {
  const run =
    kind === 'success'
      ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      : kind === 'select'
        ? Haptics.selectionAsync()
        : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  void run.catch(() => undefined);
}

const layoutKeys = [
  'flex',
  'flexGrow',
  'flexShrink',
  'flexBasis',
  'width',
  'height',
  'minWidth',
  'maxWidth',
  'minHeight',
  'maxHeight',
  'margin',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'marginHorizontal',
  'marginVertical',
  'alignSelf',
] as const;

/** Layout stays on the pressable. A flex basis on the scaled face collapses the button to a theme.border. */
function splitPressStyle(style?: ViewStyle) {
  const flat = StyleSheet.flatten(style) ?? {};
  const layout: Record<string, unknown> = {};
  const face: Record<string, unknown> = {};
  const layoutSet = new Set<string>(layoutKeys);
  for (const key of Object.keys(flat)) {
    const value = flat[key as keyof ViewStyle];
    if (layoutSet.has(key)) layout[key] = value;
    else face[key] = value;
  }
  if (layout.flex != null && layout.width === '100%') delete layout.width;
  const sized = layout.height != null || layout.flex != null || layout.flexGrow != null;
  return { layout: layout as ViewStyle, face: face as ViewStyle, sized };
}

export function PressScale({
  children,
  onPress,
  style,
  disabled,
  label,
}: {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  disabled?: boolean;
  label?: string;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  const scale = useRef(new Animated.Value(1)).current;
  const { layout, face, sized } = splitPressStyle(style);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
      }}
      onPressOut={() => {
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 4 }).start();
      }}
      style={layout}
    >
      <Animated.View style={[face, sized ? styles.pressFill : null, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

export function Arrive({ index = 0, children }: { index?: number; children: ReactNode }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const shift = useRef(new Animated.Value(14)).current;
  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 320, delay: index * 45, useNativeDriver: true }),
      Animated.timing(shift, { toValue: 0, duration: 320, delay: index * 45, useNativeDriver: true }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [index, opacity, shift]);
  return <Animated.View style={{ opacity, transform: [{ translateY: shift }] }}>{children}</Animated.View>;
}

export function Settle({ children }: { children: ReactNode }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 280, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 140, mass: 0.7 }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [opacity, scale]);
  return <Animated.View style={{ opacity, alignItems: 'center', transform: [{ scale }] }}>{children}</Animated.View>;
}

export function Skeleton({ width, height, radius = 10 }: { width: number | `${number}%`; height: number; radius?: number }) {
const theme = useTheme();
    const pulse = useRef(new Animated.Value(0.35)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.85, duration: 700, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.35, duration: 700, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return <Animated.View style={{ width, height, borderRadius: radius, backgroundColor: theme.border, opacity: pulse }} />;
}

function StepFill({ on }: { on: boolean }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const grow = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => {
    const animation = Animated.timing(grow, { toValue: on ? 1 : 0, duration: 320, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [grow, on]);
  const width = grow.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  return <Animated.View style={[styles.fill, { width }]} />;
}

function StepSlot({
  on,
  active,
  label,
  disabled,
  onPress,
}: {
  on: boolean;
  active: boolean;
  label: string;
  disabled: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  const flex = useRef(new Animated.Value(active ? 2.2 : on ? 1 : 0.72)).current;
  useEffect(() => {
    Animated.spring(flex, {
      toValue: active ? 2.2 : on ? 1 : 0.72,
      useNativeDriver: false,
      damping: 16,
      stiffness: 180,
    }).start();
  }, [active, flex, on]);
  return (
    <Animated.View style={{ flex, height: 4 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        disabled={disabled}
        onPress={onPress}
        style={styles.slot}
      >
        <StepFill on={on} />
      </Pressable>
    </Animated.View>
  );
}

export function StepTrack({ current, total, onStep }: { current: number; total: number; onStep?: (step: number) => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <View style={styles.track}>
      {Array.from({ length: total }, (_, index) => (
        <StepSlot
          key={index}
          on={index < current}
          active={index === current - 1}
          label={`Step ${index + 1}`}
          disabled={!onStep || index + 1 >= current}
          onPress={() => onStep?.(index + 1)}
        />
      ))}
    </View>
  );
}

export function MeterBars({ filled, color }: { filled: number; color: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.meter}>
      {[0, 1, 2, 3].map((index) => (
        <MeterBar key={index} on={index < filled} color={color} />
      ))}
    </View>
  );
}

function MeterBar({ on, color }: { on: boolean; color: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const grow = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(grow, { toValue: on ? 1 : 0, useNativeDriver: false, damping: 14, stiffness: 180 }).start();
  }, [grow, on]);
  const width = grow.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  return (
    <View style={styles.meterTrack}>
      <Animated.View style={[styles.meterFill, { backgroundColor: color, width }]} />
    </View>
  );
}

export function DigitRoll({ value, color, size = 13 }: { value: number; color: string; size?: number }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const text = String(Math.max(0, Math.floor(value)));
  return (
    <View style={styles.digits}>
      {text.split('').map((digit, index) => (
        <Digit key={`${text.length}-${index}`} digit={Number(digit)} color={color} size={size} />
      ))}
    </View>
  );
}

function Digit({ digit, color, size }: { digit: number; color: string; size: number }) {
  const offset = useRef(new Animated.Value(-digit * (size + 4))).current;
  useEffect(() => {
    Animated.spring(offset, {
      toValue: -digit * (size + 4),
      useNativeDriver: true,
      damping: 16,
      stiffness: 180,
    }).start();
  }, [digit, offset, size]);
  return (
    <View style={{ height: size + 4, overflow: 'hidden' }}>
      <Animated.View style={{ transform: [{ translateY: offset }] }}>
        {Array.from({ length: 10 }, (_, item) => (
          <AppText key={item} size={size} weight="semibold" color={color} style={{ height: size + 4, lineHeight: size + 4 }}>
            {item}
          </AppText>
        ))}
      </Animated.View>
    </View>
  );
}

export function GridReveal({ children }: { children: ReactNode }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const fade = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.timing(fade, { toValue: 0, duration: 700, delay: 80, useNativeDriver: true }).start();
  }, [fade]);
  return (
    <View style={styles.reveal}>
      {children}
      <Animated.View pointerEvents="none" style={[styles.grid, { opacity: fade }]}>
        {Array.from({ length: 16 }, (_, index) => (
          <View key={index} style={styles.cell} />
        ))}
      </Animated.View>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  pressFill: { width: '100%', height: '100%' },
  track: { flexDirection: 'row', gap: 6 },
  slot: {
    flex: 1,
    height: 4,
    borderRadius: 9999,
    backgroundColor: theme.surfaceMuted,
    overflow: 'hidden',
  },
  meter: { flexDirection: 'row', gap: 4, paddingTop: 4 },
  meterTrack: { flex: 1, height: 4, borderRadius: 9999, backgroundColor: theme.border, overflow: 'hidden' },
  meterFill: { height: 4, borderRadius: 9999 },
  digits: { flexDirection: 'row' },
  reveal: { overflow: 'hidden' },
  grid: {
    ...StyleSheet.absoluteFill,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: '25%',
    height: '25%',
    backgroundColor: theme.surfaceMuted,
    borderWidth: 1,
    borderColor: theme.surface,
  },
  fill: {
    height: 4,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
  },
});
}
