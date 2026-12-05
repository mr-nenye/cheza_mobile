import { Pressable, StyleSheet, View } from 'react-native';
import { radius } from '../tokens';

type Props = {
  Selected?: boolean;
  Colour: string;
  Ring?: string;
  onPress?: () => void;
};

export function ClubSwatch({ Selected = false, Colour, Ring, onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.swatch}>
      {Selected ? <View style={[styles.ring, { borderColor: Ring ?? Colour }]} /> : null}
      <View style={[styles.fill, { backgroundColor: Colour }]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  swatch: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: radius['Radius/radius-full'],
    borderWidth: 2,
  },
  fill: {
    width: 36,
    height: 36,
    borderRadius: radius['Radius/radius-full'],
  },
});
