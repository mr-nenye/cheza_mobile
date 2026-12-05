import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Chevron from '../../assets/figma/icon-chevron.svg';
import Dot from '../../assets/figma/icon-dot.svg';
import Tail from '../../assets/figma/card-tail.svg';
import { AppText } from './AppText';
import { Category } from './CategoryBadge';
import { CategoryChip } from './CategoryChip';
import { LikeButton } from './LikeButton';
import { RatingPill } from './RatingPill';
import { SportSticker } from './CardPreview';
import { colors, space } from '../tokens';

type Props = {
  address?: string;
  category?: Category;
  Description?: 'Clamped' | 'Expanded';
  name?: string;
  rating?: string;
  onClose?: () => void;
};

const BODY =
  'Gentle Monster is a South Korean luxury eyewear brand known for its experimental retail spaces that feel more like contemporary art galleries than shops. The New York flagship on Wooster Street in SoHo lets visitors explore surreal kinetic installations alongside the latest sunglasses and optical collections. Displays rotate every few months, so repeat visits rarely look the same.';

const photos = [
  require('../../assets/figma/photo-1.png'),
  require('../../assets/figma/photo-2.png'),
  require('../../assets/figma/photo-3.png'),
  require('../../assets/figma/photo-4.png'),
];

export function CardDetail({
  address = '70 Wooster St, New York, NY 10012',
  category = 'Shop',
  Description = 'Clamped',
  name = 'Gentle Monster',
  rating = '4.9',
  onClose,
}: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [open, setOpen] = useState(Description === 'Expanded');
  return (
    <View style={styles.card}>
      <SportSticker category="Football" />
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <AppText
            size={22}
            weight="semibold"
            leading={28}
            tracking={-0.44}
            color={theme.ink}
            style={styles.name}
          >
            {name}
          </AppText>
          <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={styles.close}>
            <Chevron />
          </Pressable>
        </View>
        <AppText size={13} leading={18} color={colors['Neutral/gray-500']}>
          {address}
        </AppText>
        <View style={styles.meta}>
          <Dot />
          <AppText size={13} weight="medium" leading={18} color={colors['Neutral/gray-700']}>
            {category}
          </AppText>
          <AppText size={13} weight="medium" leading={18} color={colors['Neutral/gray-400']}>
            ·
          </AppText>
          <AppText size={13} weight="medium" leading={18} color={colors['Neutral/gray-700']}>
            {rating}
          </AppText>
        </View>
      </View>
      <View style={styles.description}>
        <AppText
          size={14}
          leading={20}
          tracking={-0.08}
          color={colors['Neutral/gray-700']}
          numberOfLines={open ? undefined : 4}
          ellipsizeMode="tail"
        >
          {BODY}
        </AppText>
        <Pressable accessibilityRole="button" onPress={() => setOpen((value) => !value)}>
          <AppText size={13} weight="medium" leading={18} color={colors['Blue/blue-500']}>
            {open ? 'Show less' : 'Show more'}
          </AppText>
        </Pressable>
      </View>
      <View style={styles.photos}>
        {photos.map((photo, index) => (
          <Image key={index} source={photo} style={styles.photo} />
        ))}
      </View>
      <View style={styles.actions}>
        <CategoryChip Category={category} />
        <View style={styles.pills}>
          <LikeButton />
          <RatingPill rating={rating} />
        </View>
      </View>
      <View style={styles.tail}>
        <Tail />
      </View>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  card: {
    width: 344,
    backgroundColor: theme.paper,
    borderRadius: 24,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 24 },
    shadowRadius: 24,
    shadowOpacity: 0.55,
    elevation: 16,
  },
  header: {
    paddingHorizontal: space['Space/space-5'],
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space['Space/space-3'],
  },
  name: {
    flex: 1,
  },
  close: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    backgroundColor: colors['Neutral/gray-100'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  description: {
    paddingHorizontal: space['Space/space-5'],
    gap: 6,
  },
  photos: {
    paddingHorizontal: space['Space/space-5'],
    flexDirection: 'row',
    gap: 8,
    overflow: 'hidden',
  },
  photo: {
    width: 136,
    height: 96,
    borderRadius: 12,
    backgroundColor: colors['Neutral/gray-200'],
  },
  actions: {
    paddingTop: 2,
    paddingHorizontal: space['Space/space-5'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pills: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tail: {
    position: 'absolute',
    bottom: -11,
    left: '50%',
    marginLeft: -12,
  },
});
}
