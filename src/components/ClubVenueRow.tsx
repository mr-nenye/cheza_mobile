import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import RadioOff from '../../assets/figma/club-radio-off.svg';
import RadioOn from '../../assets/figma/club-radio-on.svg';
import { AppText } from './AppText';

type Props = {
  Selected?: boolean;
  name?: string;
  area?: string;
  onPress?: () => void;
};

export function ClubVenueRow({
  Selected = false,
  name = 'McCarren Park Field',
  area = '',
  onPress,
}: Props) {
const theme = useTheme();
    return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.row}>
      <View style={styles.text}>
        <AppText size={14} weight="semibold" leading={20} color={theme.text}>
          {name}
        </AppText>
        <AppText size={12} leading={16} color={theme.textSecondary}>
          {area}
        </AppText>
      </View>
      {Selected ? <RadioOn width={22} height={22} /> : <RadioOff width={22} height={22} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 60,
    width: '100%',
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  text: {
    flex: 1,
  },
});
