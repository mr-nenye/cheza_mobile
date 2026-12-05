import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import { colors } from '../tokens';

export type MapPinState = 'Small' | 'Default' | 'Large' | 'Selected';

type Props = {
  State?: MapPinState;
  source?: ImageSourcePropType;
};

const spec: Record<MapPinState, { size: number; radius: number; border: string }> = {
  Small: { size: 22, radius: 11, border: colors['Neutral/gray-0'] },
  Default: { size: 30, radius: 15, border: colors['Neutral/gray-0'] },
  Large: { size: 40, radius: 20, border: colors['Neutral/gray-0'] },
  Selected: { size: 40, radius: 20, border: colors['Blue/blue-500'] },
};

/** Map/Pin. Shadow 0 4 12 rgba(0,0,0,0.55), spread 0. */
export function MapPin({ State = 'Default', source }: Props) {
  const item = spec[State];
  return (
    <View
      style={[
        styles.pin,
        {
          width: item.size,
          height: item.size,
          borderRadius: item.radius,
          borderColor: item.border,
        },
      ]}
    >
      {source ? <Image source={source} style={StyleSheet.absoluteFill} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  pin: {
    backgroundColor: colors['Neutral/slate-700'],
    borderWidth: 2.5,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    shadowOpacity: 0.55,
    elevation: 4,
  },
});
