import { ReactNode, useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sport, SportIcon, sportFrame } from './SportIcon';
import { colors } from '../tokens';

export type SportPinState = 'Default' | 'Selected';

type Props = {
  Sport?: Sport;
  State?: SportPinState;
  /** Instance resize. Default is 38; selected is 48; zoom ≥ 15 uses 48. */
  size?: number;
  /** Hosted by the signed-in account. Adds a light gold shimmer. */
  mine?: boolean;
  onPress?: () => void;
};

const GOLD = '#F0C36A';

/** Map/Sport pin. Default shadow is baked into the icon SVG (dy 4, blur 4, 25%). Selected adds a blue glow. */
export function MapSportPin({ Sport = 'Basketball', State = 'Default', size, mine = false, onPress }: Props) {
  const box = size ?? (State === 'Selected' ? 48 : 38);
  const frame = sportFrame(Sport);
  const selected = State === 'Selected';
  const art = (
    <View
      style={{
        width: frame.width,
        height: frame.height,
        transform: [{ scaleX: box / frame.width }, { scaleY: box / frame.height }],
      }}
    >
      <SportIcon Sport={Sport} />
    </View>
  );

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.hit,
        { width: box, height: box },
        mine ? null : selected ? styles.selected : styles.resting,
        mine && selected ? styles.selected : null,
      ]}
    >
      {mine ? <MineSticker box={box}>{art}</MineSticker> : art}
    </Pressable>
  );
}

function MineSticker({ box, children }: { box: number; children: ReactNode }) {
  const hover = useRef(new Animated.Value(0)).current;
  const sweep = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const float = Animated.loop(
      Animated.sequence([
        Animated.timing(hover, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(hover, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const shine = Animated.loop(
      Animated.sequence([
        Animated.timing(sweep, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(1700),
        Animated.timing(sweep, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
    );
    float.start();
    shine.start();
    return () => {
      float.stop();
      shine.stop();
    };
  }, [hover, sweep]);

  const lift = hover.interpolate({ inputRange: [0, 1], outputRange: [0, -3] });
  const band = sweep.interpolate({ inputRange: [0, 1], outputRange: [-box, box] });

  return (
    <View style={styles.mine} pointerEvents="box-none">
      <Animated.View style={[styles.gold, { width: box, height: box, transform: [{ translateY: lift }] }]}>
        <View style={[styles.clip, { width: box, height: box }]}>
          {children}
          <Animated.View pointerEvents="none" style={[styles.sheen, { transform: [{ translateX: band }, { rotate: '18deg' }] }]}>
            <LinearGradient
              colors={['rgba(255,244,214,0)', 'rgba(255,236,186,0.72)', 'rgba(255,244,214,0)']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{ width: box * 0.42, height: box * 1.5 }}
            />
          </Animated.View>
        </View>
      </Animated.View>
      <Spark box={box} left={box * 0.28} drift={-5} delay={0} />
      <Spark box={box} left={box * 0.48} drift={2} delay={420} />
      <Spark box={box} left={box * 0.66} drift={6} delay={860} />
    </View>
  );
}

function Spark({ box, left, drift, delay }: { box: number; left: number; drift: number; delay: number }) {
  const fall = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(fall, {
          toValue: 1,
          duration: 1600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(700),
        Animated.timing(fall, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [delay, fall]);

  const translateY = fall.interpolate({ inputRange: [0, 1], outputRange: [0, 14] });
  const translateX = fall.interpolate({ inputRange: [0, 1], outputRange: [0, drift] });
  const opacity = fall.interpolate({ inputRange: [0, 0.12, 0.72, 1], outputRange: [0, 0.8, 0.35, 0] });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.spark,
        {
          left,
          top: box * 0.72,
          opacity,
          transform: [{ translateX }, { translateY }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  hit: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  resting: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 3,
    shadowOpacity: 0.45,
    elevation: 3,
  },
  selected: {
    shadowColor: colors['Blue/blue-500'],
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 3,
    shadowOpacity: 0.9,
    elevation: 6,
  },
  mine: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gold: {
    shadowColor: GOLD,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    shadowOpacity: 0.55,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clip: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  spark: {
    position: 'absolute',
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#F6D78A',
  },
});
