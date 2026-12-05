import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { colors } from '../tokens';

type Props = {
  label: string;
  /** Clockwise degrees. Omit for an untilted label. */
  rotation?: number;
  /** Both themes use the white pill. Accepted so call sites can pass the screen theme. */
  Theme?: 'Dark' | 'Light';
};

/** Map/Pin label 359:10222. Drop shadow 0 4 5 rgba(0,0,0,0.45), spread 0. */
export function MapPinLabel({ label, rotation = 0, Theme = 'Dark' }: Props) {
  const text = Theme === 'Light' ? colors['Neutral/gray-900'] : colors['Neutral/gray-900'];
  return (
    <View style={[styles.pill, rotation !== 0 ? { transform: [{ rotate: `${rotation}deg` }] } : null]}>
      <AppText size={13} weight="bold" leading={13} tracking={-0.26} color={text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: colors['Neutral/gray-0'],
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 9999,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    shadowOpacity: 0.45,
  },
});
