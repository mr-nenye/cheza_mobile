import { ReactNode } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { PressScale } from './motion';
import { useTheme } from '../theme';
import { colors, radius } from '../tokens';

export type ButtonVariant = 'Primary' | 'White' | 'Dark' | 'Black' | 'Gray';
export type ButtonSize = 'Large' | 'Medium' | 'Small';

type Props = {
  label?: string;
  Variant?: ButtonVariant;
  Size?: ButtonSize;
  icon?: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
};

const heights: Record<ButtonSize, number> = {
  Large: 52,
  Medium: 48,
  Small: 44,
};

const fontSizes: Record<ButtonSize, number> = {
  Large: 16,
  Medium: 15,
  Small: 14,
};

const fills: Record<ButtonVariant, string> = {
  Primary: colors['Blue/blue-500'],
  White: colors['Neutral/gray-0'],
  Dark: colors['Neutral/slate-800'],
  Black: colors['Neutral/gray-900'],
  Gray: colors['Neutral/gray-100'],
};

export function Button({
  label = 'Continue',
  Variant = 'Primary',
  Size = 'Large',
  icon,
  onPress,
  style,
}: Props) {
  const theme = useTheme();
  const lightLabel = Variant === 'Gray';
  const fill = Variant === 'White' ? theme.accent : fills[Variant];
  const labelColor =
    Variant === 'White' ? theme.onAccent : lightLabel ? colors['Neutral/gray-900'] : colors['Neutral/gray-0'];
  return (
    <PressScale
      label={label}
      onPress={onPress}
      style={{
        ...styles.base,
        height: heights[Size],
        backgroundColor: fill,
        borderWidth: Variant === 'Dark' ? 1 : 0,
        borderColor: colors['Neutral/slate-700'],
        flexDirection: icon ? 'row' : 'column',
        gap: icon ? 8 : 0,
        ...style,
      }}
    >
      {icon}
      <AppText
        size={fontSizes[Size]}
        weight="semibold"
        color={labelColor}
        tracking={Size === 'Large' ? -0.176 : 0}
      >
        {label}
      </AppText>
    </PressScale>
  );
}

const styles = StyleSheet.create({
  base: {
    width: '100%',
    borderRadius: radius['Radius/radius-full'],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
