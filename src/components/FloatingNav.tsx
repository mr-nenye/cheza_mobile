import { ReactNode, useEffect, useRef, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import Globe from '../../assets/figma/icon-globe.svg';
import GlobeMuted from '../../assets/figma/icon-globe-muted.svg';
import Search from '../../assets/figma/icon-search.svg';
import SearchActive from '../../assets/figma/icon-search-active.svg';
import User from '../../assets/figma/icon-user.svg';
import UserActive from '../../assets/figma/icon-user-active.svg';
import { tap } from './motion';

export type NavActive = 'Explore' | 'Discover' | 'Profile';

type Props = {
  Active?: NavActive;
};

const order: NavActive[] = ['Explore', 'Discover', 'Profile'];
const indicatorLeft = [5, 89, 172];
const href = {
  Explore: '/map',
  Discover: '/discover',
  Profile: '/profile',
} as const;

/** Where the bubble last came to rest, so the next screen can slide from there. */
let settled: NavActive = 'Explore';

export function FloatingNav({ Active = 'Explore' }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const origin = indicatorLeft[order.indexOf(settled)];
  const destination = indicatorLeft[order.indexOf(Active)];
  const slide = useRef(new Animated.Value(origin)).current;
  const squish = useRef(new Animated.Value(0)).current;
  const stretch = squish.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [0.9, 1, 1.1],
  });
  const plump = squish.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [1.12, 1, 0.92],
  });

  useEffect(() => {
    if (origin === destination) {
      settled = Active;
      slide.setValue(destination);
      squish.setValue(0);
      return;
    }
    slide.setValue(origin);
    squish.setValue(1);
    const animation = Animated.parallel([
      Animated.spring(slide, {
        toValue: destination,
        useNativeDriver: true,
        damping: 14,
        stiffness: 220,
        mass: 0.55,
        restDisplacementThreshold: 0.15,
        restSpeedThreshold: 0.15,
      }),
      Animated.spring(squish, {
        toValue: 0,
        useNativeDriver: true,
        damping: 5,
        stiffness: 160,
        mass: 0.45,
        restDisplacementThreshold: 0.04,
        restSpeedThreshold: 0.04,
      }),
    ]);
    animation.start(({ finished }) => {
      if (finished) settled = Active;
    });
    return () => animation.stop();
  }, [Active, destination, origin, slide, squish]);

  function open(next: NavActive) {
    if (next === Active) return;
    tap('select');
    router.replace(href[next]);
  }

  return (
    <View style={styles.bar}>
      <View pointerEvents="none" style={styles.clip}>
        {/* Figma Glass. Instance fill rgba(43,48,59,0.5). Glass blur radius was not exported — intensity 40. */}
        <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={styles.tint} />
      </View>
      <View pointerEvents="none" style={styles.rim} />
      <View pointerEvents="none" style={styles.highlight} />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.indicatorWrap,
          { transform: [{ translateX: slide }, { scaleX: stretch }, { scaleY: plump }] },
        ]}
      >
        <View style={styles.indicatorShadow} />
        <View style={styles.indicator} />
      </Animated.View>
      <Tab name="Explore" onPress={() => open('Explore')}>
        {Active === 'Explore' ? <Globe /> : <GlobeMuted />}
      </Tab>
      <Tab name="Discover" onPress={() => open('Discover')}>
        {Active === 'Discover' ? <SearchActive /> : <Search />}
      </Tab>
      <Tab name="Profile" onPress={() => open('Profile')}>
        {Active === 'Profile' ? <UserActive /> : <User />}
      </Tab>
    </View>
  );
}

function Tab({
  children,
  onPress,
  name,
}: {
  children: ReactNode;
  onPress: () => void;
  name: string;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={name} onPress={onPress} style={styles.tab}>
      {children}
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  bar: {
    width: 262,
    height: 74,
    borderRadius: 9999,
    padding: 5,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowRadius: 32,
    shadowOpacity: 0.6,
    elevation: 12,
  },
  clip: {
    ...StyleSheet.absoluteFill,
    borderRadius: 9999,
    overflow: 'hidden',
  },
  tint: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(43,48,59,0.5)',
  },
  rim: {
    ...StyleSheet.absoluteFill,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  highlight: {
    position: 'absolute',
    top: 1,
    left: 20,
    right: 20,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  indicatorWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 84,
    height: 74,
  },
  indicatorShadow: {
    position: 'absolute',
    top: 7,
    left: 2,
    width: 80,
    height: 60,
    borderRadius: 9999,
    backgroundColor: theme.paper,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    shadowOpacity: 0.4,
  },
  indicator: {
    position: 'absolute',
    top: 5,
    left: 0,
    width: 84,
    height: 64,
    borderRadius: 9999,
    backgroundColor: theme.paper,
  },
  tab: {
    width: 84,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
