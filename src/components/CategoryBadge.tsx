import { StyleSheet, View } from 'react-native';
import Bar from '../../assets/figma/icon-bar.svg';
import Shop from '../../assets/figma/icon-shop.svg';
import Cafe from '../../assets/figma/icon-cafe.svg';
import Barber from '../../assets/figma/icon-barber.svg';
import Restaurant from '../../assets/figma/icon-restaurant.svg';
import { colors } from '../tokens';

export type Category = 'Bar' | 'Shop' | 'Cafe' | 'Barber' | 'Restaurant';

type Props = {
  Category?: Category;
};

const spec: Record<Category, { color: string; Icon: typeof Bar }> = {
  Bar: { color: colors['Purple/purple-500'], Icon: Bar },
  Shop: { color: colors['Pink/pink-500'], Icon: Shop },
  Cafe: { color: colors['Orange/orange-500'], Icon: Cafe },
  Barber: { color: colors['Sky/sky-500'], Icon: Barber },
  Restaurant: { color: colors['Green/green-500'], Icon: Restaurant },
};

export function CategoryBadge({ Category = 'Shop' }: Props) {
  const item = spec[Category];
  const Icon = item.Icon;
  return (
    <View style={[styles.badge, { backgroundColor: item.color }]}>
      <Icon />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 24,
    height: 24,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
