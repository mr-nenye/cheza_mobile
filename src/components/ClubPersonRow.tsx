import { useMemo } from 'react';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';
import { radius } from '../tokens';

const leo = require('../../assets/figma/avatar-leo.png');

type Props = {
  Invited?: boolean;
  name?: string;
  handle?: string;
  avatar?: ImageSourcePropType;
  onPress?: () => void;
};

export function ClubPersonRow({
  Invited = false,
  name = 'Leo Park',
  handle = '@leopark',
  avatar = leo,
  onPress,
}: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.row}>
      <Image source={avatar} style={styles.avatar} />
      <View style={styles.text}>
        <AppText size={14} weight="semibold" leading={20} color={theme.text}>
          {name}
        </AppText>
        <AppText size={12} leading={16} color={theme.textSecondary}>
          {handle}
        </AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={[styles.invite, Invited ? styles.invited : styles.open]}
      >
        <AppText
          size={13}
          weight="semibold"
          color={Invited ? theme.textSoft : theme.onAccent}
        >
          {Invited ? 'Invited' : 'Invite'}
        </AppText>
      </Pressable>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  row: {
    height: 56,
    width: '100%',
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius['Radius/radius-full'],
  },
  text: {
    flex: 1,
  },
  invite: {
    height: 32,
    paddingHorizontal: 14,
    borderRadius: radius['Radius/radius-full'],
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  open: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  invited: {
    backgroundColor: 'transparent',
    borderColor: theme.border,
  },
});
}
