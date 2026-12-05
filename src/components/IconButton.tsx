import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import BackIcon from '../../assets/figma/icon-back.svg';
import { colors, radius } from '../tokens';

type Props = {
  onPress?: () => void;
  style?: ViewStyle;
};

export function IconButton({ onPress, style }: Props) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={[styles.button, style]}>
      <BackIcon width={20} height={20} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: colors['Neutral/slate-800'],
    borderWidth: 1,
    borderColor: colors['Neutral/slate-700'],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
