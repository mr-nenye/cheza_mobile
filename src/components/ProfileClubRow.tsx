import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import Chevron from '../../assets/figma/icon-chevron-18.svg';
import { AppText } from './AppText';

type Props = {
  name: string;
  avatar: ImageSourcePropType;
  onPress?: () => void;
};

/** Profile/Club row — 36px avatar, name, chevron. */
export function ProfileClubRow({ name, avatar, onPress }: Props) {
const theme = useTheme();
    return (
    <Pressable onPress={onPress} style={styles.row}>
      <Image source={avatar} style={styles.avatar} />
      <AppText size={15} weight="medium" color={theme.text} style={styles.name}>
        {name}
      </AppText>
      <Chevron />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  name: {
    flex: 1,
  },
});
