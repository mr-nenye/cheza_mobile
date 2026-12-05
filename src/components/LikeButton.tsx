import { useState } from 'react';
import { useTheme } from '../theme';
import { Pressable, StyleSheet } from 'react-native';
import Heart from '../../assets/figma/icon-heart.svg';
import HeartFilled from '../../assets/figma/icon-heart-filled.svg';
import { AppText } from './AppText';
import { colors } from '../tokens';

export type LikeState = 'Default' | 'Liked';

type Props = {
  State?: LikeState;
};

export function LikeButton({ State = 'Default' }: Props) {
const theme = useTheme();
    const [state, setState] = useState<LikeState>(State);
  const liked = state === 'Liked';
  const Icon = liked ? HeartFilled : Heart;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => setState(liked ? 'Default' : 'Liked')}
      style={[styles.button, liked ? styles.liked : styles.idle]}
    >
      <Icon />
      <AppText
        size={13}
        weight="semibold"
        color={liked ? theme.text : colors['Pink/pink-500']}
      >
        {liked ? '25' : '24'}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 32,
    paddingHorizontal: 10,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  idle: {
    backgroundColor: colors['Pink/pink-50'],
  },
  liked: {
    backgroundColor: colors['Pink/pink-500'],
  },
});
