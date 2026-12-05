import { useEffect, useRef, useSyncExternalStore, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Animated, StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { colors } from '../tokens';
import { tap } from './motion';

type Tone = 'ok' | 'bad';

type Notice = { id: number; message: string; tone: Tone };

type Burst = { message: string; detail: string };

let notices: Notice[] = [];
let burst: Burst | null = null;
let burstTimer: ReturnType<typeof setTimeout> | null = null;
let burstDone: (() => void) | null = null;
let nextId = 1;
let view: { notices: Notice[]; burst: Burst | null } = { notices, burst };
const listeners = new Set<() => void>();

function emit() {
  view = { notices, burst };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function snapshot() {
  return view;
}

export function toast(message: string, tone: Tone = 'ok') {
  const id = nextId++;
  notices = [...notices, { id, message, tone }];
  emit();
  setTimeout(() => {
    notices = notices.filter((item) => item.id !== id);
    emit();
  }, 2600);
}

export function celebrate(message: string, detail: string, onDone: () => void) {
  if (burstTimer) clearTimeout(burstTimer);
  burst = { message, detail };
  burstDone = onDone;
  emit();
  void tap('success');
  burstTimer = setTimeout(() => {
    const done = burstDone;
    burst = null;
    burstDone = null;
    burstTimer = null;
    emit();
    done?.();
  }, 1100);
}

export function ToastHost() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const state = useSyncExternalStore(subscribe, snapshot, snapshot);
  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <View pointerEvents="none" style={styles.stack}>
        {state.notices.map((item) => (
          <View key={item.id} style={[styles.toast, item.tone === 'bad' ? styles.bad : styles.ok]}>
            <StatusMark tone={item.tone} />
            <AppText size={14} weight="medium" leading={20} color={theme.text} style={styles.toastText}>
              {item.message}
            </AppText>
          </View>
        ))}
      </View>
      {state.burst ? <BurstView message={state.burst.message} detail={state.burst.detail} /> : null}
    </View>
  );
}

function StatusMark({ tone }: { tone: Tone }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const scale = useRef(new Animated.Value(0)).current;
  const draw = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 220 }),
      Animated.timing(draw, { toValue: 1, duration: 220, useNativeDriver: false }),
    ]).start();
  }, [draw, scale]);
  const ok = tone === 'ok';
  const stem = draw.interpolate({ inputRange: [0, 1], outputRange: [0, ok ? 7 : 10] });
  const arm = draw.interpolate({ inputRange: [0, 0.45, 1], outputRange: [0, 0, 5] });
  return (
    <Animated.View style={[styles.mark, { backgroundColor: ok ? colors['Green/green-500'] : colors['Red/red-500'], transform: [{ scale }] }]}>
      {ok ? (
        <View style={styles.check}>
          <Animated.View style={[styles.checkShort, { width: arm }]} />
          <Animated.View style={[styles.checkLong, { width: stem }]} />
        </View>
      ) : (
        <Animated.View style={[styles.cross, { width: stem }]} />
      )}
    </Animated.View>
  );
}

function BurstView({ message, detail }: Burst) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const scale = useRef(new Animated.Value(0.86)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 180 }),
      Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]).start();
  }, [opacity, scale]);
  return (
    <View style={styles.burst}>
      <Animated.View style={[styles.burstCard, { opacity, transform: [{ scale }] }]}>
        <AppText size={28} weight="semibold" leading={34} tracking={-0.4} color={theme.text} align="center">
          {message}
        </AppText>
        <AppText size={15} leading={22} color={theme.textSoft} align="center">
          {detail}
        </AppText>
      </Animated.View>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  stack: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 110,
    gap: 8,
  },
  toast: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  toastText: { flex: 1 },
  mark: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { width: 12, height: 8, position: 'relative' },
  checkShort: {
    position: 'absolute',
    left: 0,
    bottom: 1,
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.paper,
    transform: [{ rotate: '45deg' }],
  },
  checkLong: {
    position: 'absolute',
    left: 3,
    bottom: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.paper,
    transform: [{ rotate: '-40deg' }],
  },
  cross: {
    height: 2,
    borderRadius: 1,
    backgroundColor: theme.paper,
    transform: [{ rotate: '45deg' }],
  },
  ok: { backgroundColor: theme.surface },
  bad: { backgroundColor: '#3a1d24' },
  burst: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  burstCard: {
    width: '100%',
    borderRadius: 28,
    backgroundColor: theme.surface,
    paddingHorizontal: 24,
    paddingVertical: 32,
    gap: 8,
  },
});
}
