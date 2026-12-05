import { StyleSheet, View } from 'react-native';
import { colors } from '../tokens';

export type HomeIndicatorTheme = 'Dark' | 'Light';

type Props = {
  Theme?: HomeIndicatorTheme;
};

export function IosHomeIndicator({ Theme = 'Dark' }: Props) {
  const light = Theme === 'Light';
  return (
    <View style={styles.bar} pointerEvents="none">
      <View
        style={[
          styles.pill,
          { backgroundColor: light ? colors['Neutral/gray-900'] : colors['Neutral/gray-0'] },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 34,
    width: 402,
  },
  pill: {
    position: 'absolute',
    left: 131.5,
    top: 21,
    width: 139,
    height: 5,
    borderRadius: 100,
  },
});
