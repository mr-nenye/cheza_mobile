import { ReactNode } from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius } from '../tokens';

type Props = {
  Theme?: 'Dark' | 'Light';
  Icon?: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

/** Map/Control button. Drop shadow 0 4 6 rgba(0,0,0,0.25), spread 0. */
export function MapControlButton({ Theme = 'Dark', Icon, onPress, style }: Props) {
  const light = Theme === 'Light';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, light ? styles.light : styles.dark, style]}
    >
      {Icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: radius['Radius/radius-full'],
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    shadowOpacity: 0.25,
    elevation: 4,
  },
  dark: {
    backgroundColor: 'rgba(0,0,0,0.88)',
  },
  light: {
    backgroundColor: colors['Neutral/gray-0'],
    borderWidth: 1,
    borderColor: colors['Neutral/slate-200'],
  },
});
