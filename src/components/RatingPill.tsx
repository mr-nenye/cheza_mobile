import { StyleSheet, View } from 'react-native';
import Check from '../../assets/figma/icon-check.svg';
import { AppText } from './AppText';
import { colors } from '../tokens';

type Props = {
  rating?: string;
};

export function RatingPill({ rating = '4.9' }: Props) {
  return (
    <View style={styles.pill}>
      <Check />
      <AppText size={13} weight="semibold" color={colors['Blue/blue-500']}>
        {rating}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    height: 32,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-50'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
