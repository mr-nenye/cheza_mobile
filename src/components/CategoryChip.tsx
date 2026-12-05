import { StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { Category, CategoryBadge } from './CategoryBadge';
import { colors } from '../tokens';

type Props = {
  Category?: Category;
};

export function CategoryChip({ Category = 'Shop' }: Props) {
  return (
    <View style={styles.chip}>
      <CategoryBadge Category={Category} />
      <AppText size={13} weight="medium" color={colors['Neutral/slate-600']}>
        {Category}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 32,
    paddingLeft: 4,
    paddingRight: 12,
    borderRadius: 9999,
    backgroundColor: colors['Neutral/slate-50'],
    borderWidth: 1,
    borderColor: colors['Neutral/slate-200'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
