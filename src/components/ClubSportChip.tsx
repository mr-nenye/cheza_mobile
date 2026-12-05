import { ReactNode } from 'react';
import { useTheme } from '../theme';
import { StyleSheet, View } from 'react-native';
import Football from '../../assets/figma/sport-football-chip.svg';
import { AppText } from './AppText';
import { colors, radius } from '../tokens';

type Props = {
  label?: string;
  sport?: ReactNode;
};

export function ClubSportChip({ label = 'Football', sport }: Props) {
const theme = useTheme();
    return (
    <View style={styles.chip}>
      <View style={styles.icon}>{sport ?? <Football width={22} height={22} />}</View>
      <AppText size={13} weight="semibold" color={theme.text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 34,
    paddingLeft: 6,
    paddingRight: 12,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: 'rgba(51,92,255,0.16)',
    borderWidth: 1,
    borderColor: colors['Blue/blue-500'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
