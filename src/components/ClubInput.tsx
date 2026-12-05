import { useMemo } from 'react';
import { StyleSheet, TextInput, ViewStyle } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { interAutoLineHeight } from '../tokens';

export type ClubInputState = 'Placeholder' | 'Filled';

type Props = {
  State?: ClubInputState;
  value?: string;
  placeholder?: string;
  onChangeText?: (value: string) => void;
  style?: ViewStyle;
};

export function ClubInput({
  State,
  value = '',
  placeholder = 'Club name',
  onChangeText,
  style,
}: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const filled = State ? State === 'Filled' : value.length > 0;
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={filled ? undefined : placeholder}
      placeholderTextColor={theme.textTertiary}
      allowFontScaling={false}
      autoCapitalize="words"
      autoCorrect={false}
      style={[styles.input, { color: filled ? theme.text : theme.textTertiary }, style]}
    />
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  input: {
    height: 52,
    width: '100%',
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 16,
    paddingVertical: 0,
    fontFamily: 'Inter_500Medium',
    fontSize: 16,
    lineHeight: interAutoLineHeight(16),
  },
});
}
