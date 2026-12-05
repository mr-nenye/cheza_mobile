import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText } from './AppText';
import { radius } from '../tokens';

export type ClubCtaState = 'Enabled' | 'Disabled';

type Props = {
  State?: ClubCtaState;
  label?: string;
  onPress?: () => void;
  style?: ViewStyle;
};

export function ClubCtaBar({ State = 'Enabled', label = 'Continue', onPress, style }: Props) {
const theme = useTheme();
    const enabled = State === 'Enabled';
  return (
    <View style={[styles.bar, style]} pointerEvents="box-none">
      <LinearGradient
        colors={[theme.scrim0, theme.canvas, theme.canvas]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !enabled }}
        disabled={!enabled}
        onPress={onPress}
        style={[styles.button, { backgroundColor: enabled ? theme.accent : theme.surfaceMuted }]}
      >
        <AppText
          size={17}
          weight="semibold"
          color={enabled ? theme.onAccent : theme.textTertiary}
        >
          {label}
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: 402,
    height: 130,
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 34,
  },
  button: {
    height: 56,
    borderRadius: radius['Radius/radius-full'],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
