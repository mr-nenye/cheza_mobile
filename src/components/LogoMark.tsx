import { StyleSheet, View } from 'react-native';
import { colors } from '../tokens';

/**
 * Logo mark from node 365:10622.
 * The source SVG is 120×120 with the 72 disc at (24, 8). The blue glow is an SVG
 * filter (morphology erode 8, offset y 16, gaussian stdDeviation 16, #335CFF at 0.6).
 * React Native shadows cannot erode the shadow source, so the blur, offset, color,
 * and opacity are applied directly.
 */
export function LogoMark() {
  return (
    <View style={styles.slot}>
      <View style={styles.disc}>
        <View style={styles.ring} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    width: 72,
    height: 72,
    overflow: 'visible',
  },
  disc: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors['Blue/blue-500'],
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors['Blue/blue-500'],
    shadowOffset: { width: 0, height: 16 },
    shadowRadius: 16,
    shadowOpacity: 0.6,
  },
  ring: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 6,
    borderColor: colors['Neutral/gray-0'],
  },
});
