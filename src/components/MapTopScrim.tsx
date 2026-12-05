import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
  Theme?: 'Dark' | 'Light';
};

export function MapTopScrim({ Theme = 'Dark' }: Props) {
  const light = Theme === 'Light';
  return (
    <LinearGradient
      colors={
        light
          ? ['rgba(245,247,250,0.92)', 'rgba(245,247,250,0.55)', 'rgba(245,247,250,0)']
          : ['rgba(24,27,37,0.92)', 'rgba(24,27,37,0.55)', 'rgba(0,0,0,0)']
      }
      locations={[0, 0.55, 1]}
      style={styles.scrim}
      pointerEvents="none"
    />
  );
}

const styles = StyleSheet.create({
  scrim: {
    width: 402,
    height: 240,
  },
});
