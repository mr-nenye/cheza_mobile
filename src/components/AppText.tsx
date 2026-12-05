import { Text, TextProps, TextStyle } from 'react-native';
import { interAutoLineHeight } from '../tokens';

const families = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

type Weight = keyof typeof families;

type Props = TextProps & {
  size: number;
  weight?: Weight;
  color: string;
  /** Figma letter-spacing in px. Omit for 0. */
  tracking?: number;
  /** Figma line-height in px. Omit to use Inter Auto (leading: normal). */
  leading?: number;
  align?: TextStyle['textAlign'];
};

export function AppText({
  size,
  weight = 'regular',
  color,
  tracking = 0,
  leading,
  align,
  style,
  ...rest
}: Props) {
  return (
    <Text
      allowFontScaling={false}
      {...rest}
      style={[
        {
          fontFamily: families[weight],
          fontSize: size,
          lineHeight: leading ?? interAutoLineHeight(size),
          letterSpacing: tracking,
          color,
          textAlign: align,
          includeFontPadding: false,
        },
        style,
      ]}
    />
  );
}
