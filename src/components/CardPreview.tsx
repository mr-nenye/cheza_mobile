import { useMemo } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import Direction from '../../assets/figma/icon-direction.svg';
import Tail from '../../assets/figma/card-tail.svg';
import { AppText } from './AppText';
import { Sport, SportIcon } from './SportIcon';
import { colors, radius, space } from '../tokens';

type Props = {
  address?: string;
  category?: string;
  title?: string;
  sport?: Sport;
};

const ADDRESS = '';

export function CardPreview({ address = ADDRESS, category = '', title = '', sport = 'Football' }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.card}>
      <SportSticker category={category} sport={sport} />
      <AppText
        size={18}
        weight="semibold"
        leading={28}
        tracking={-0.36}
        color={theme.ink}
        align="center"
        style={styles.title}
        numberOfLines={2}
      >
        {title}
      </AppText>
      <View style={styles.body}>
        <View style={styles.match}>
          <AppText size={13} weight="semibold" leading={22} color={theme.canvas} align="center">
            {address}
          </AppText>
        </View>
        <View style={styles.footer}>
          <AppText size={12} leading={16} color="transparent">
            {address}
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Get direction"
            style={styles.direction}
            onPress={() => Linking.openURL(`http://maps.apple.com/?q=${encodeURIComponent(address)}`)}
          >
            <Direction />
            <AppText size={12} weight="medium" leading={16} color={colors['Blue/blue-500']}>
              Get direction
            </AppText>
          </Pressable>
        </View>
      </View>
      <View style={styles.tail}>
        <Tail />
      </View>
    </View>
  );
}

export function SportSticker({ category, sport = 'Football' }: { category: string; sport?: Sport }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.stickerBounds}>
      <View style={styles.sticker}>
        <View pointerEvents="none" style={styles.stickerShadow} />
        <View style={styles.badge}>
          <View style={styles.badgeIcon}>
            <View style={styles.badgeScale}>
              <SportIcon Sport={sport} />
            </View>
          </View>
        </View>
        <AppText size={16} weight="bold" leading={24} tracking={-0.32} color={theme.ink}>
          {category}
        </AppText>
      </View>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  card: {
    width: 300,
    backgroundColor: theme.paper,
    borderRadius: 28,
    paddingTop: 24,
    paddingBottom: 8,
    paddingHorizontal: 8,
    gap: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 24 },
    shadowRadius: 24,
    shadowOpacity: 0.55,
    elevation: 16,
  },
  title: {
    height: 28,
    width: '100%',
  },
  body: {
    width: '100%',
  },
  match: {
    width: 284,
    gap: 14,
    alignItems: 'center',
  },
  crests: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bfcSlot: {
    width: 46,
    height: 46,
  },
  bfcTurn: {
    position: 'absolute',
    left: -1.92,
    top: -1.92,
    width: 49.834,
    height: 49.834,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bfc: {
    width: 46,
    height: 46,
    borderRadius: radius['Radius/radius-14'],
    backgroundColor: colors['Green/green-500'],
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-5deg' }],
  },
  eruSlot: {
    width: 42,
    height: 49,
  },
  eruBox: {
    position: 'absolute',
    left: -10,
    top: -3,
    width: 52,
    height: 52,
  },
  eruTurn: {
    position: 'absolute',
    left: -2.17,
    top: -2.17,
    width: 56.334,
    height: 56.334,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eru: {
    width: 52,
    height: 52,
    borderRadius: radius['Radius/radius-14'],
    backgroundColor: colors['Semantic/bg-brand'],
    borderWidth: 3,
    borderColor: theme.paper,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '5deg' }],
  },
  copy: {
    width: '100%',
    alignItems: 'center',
    gap: space['spacing-2'],
  },
  when: {
    height: 15,
    width: 226,
    overflow: 'hidden',
    alignItems: 'center',
  },
  address: {
    width: '100%',
  },
  footer: {
    width: '100%',
    paddingTop: 10,
    paddingBottom: 6,
    paddingHorizontal: 8,
    gap: 4,
  },
  direction: {
    height: 40,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: colors['Blue/blue-50'],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space['Space/space-2'],
    paddingHorizontal: space['Space/space-6'],
  },
  tail: {
    position: 'absolute',
    bottom: -11,
    left: '50%',
    marginLeft: -12,
  },
  stickerBounds: {
    position: 'absolute',
    left: 0,
    top: -24,
    width: 108.972,
    height: 39.386,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sticker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: theme.paper,
    paddingLeft: 4,
    paddingRight: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    transform: [{ rotate: '-4deg' }],
  },
  stickerShadow: {
    position: 'absolute',
    left: 4,
    right: 4,
    top: 4,
    bottom: 4,
    borderRadius: 9999,
    backgroundColor: theme.paper,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    shadowOpacity: 0.35,
  },
  badge: {
    width: 24,
    height: 24,
    borderRadius: 9999,
    backgroundColor: colors['Green/green-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIcon: {
    width: 20,
    height: 20,
  },
  badgeScale: {
    position: 'absolute',
    left: -10,
    top: -10,
    width: 40,
    height: 40,
    transform: [{ scale: 0.5 }],
  },
});
}
