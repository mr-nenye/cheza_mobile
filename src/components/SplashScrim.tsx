import { StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

/** Splash scrim 366:10538. Radial gradient, center (201, 437), radius 481.01. */
export function SplashScrim() {
  return (
    <Svg width={402} height={874} style={StyleSheet.absoluteFill}>
      <Defs>
        <RadialGradient
          id="splashScrim"
          cx={201}
          cy={437}
          r={481.01}
          gradientUnits="userSpaceOnUse"
        >
          <Stop offset="0" stopColor="rgb(24,27,37)" stopOpacity={0.35} />
          <Stop offset="0.7" stopColor="rgb(24,27,37)" stopOpacity={0.92} />
          <Stop offset="1" stopColor="rgb(24,27,37)" stopOpacity={0.92} />
        </RadialGradient>
      </Defs>
      <Rect width={402} height={874} fill="url(#splashScrim)" />
    </Svg>
  );
}
