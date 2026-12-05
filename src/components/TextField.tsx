import { useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { AppText } from './AppText';
import { fieldPalette, FocusRing } from './FocusRing';
import { interAutoLineHeight } from '../tokens';
import { useTheme } from '../theme';

export type TextFieldState = 'Default' | 'Focused';

type Props = {
  label?: string;
  value?: string;
  State?: TextFieldState;
  onChangeText?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
};

export function TextField({
  label = 'Email',
  value = '',
  State = 'Default',
  onChangeText,
  onFocus,
  onBlur,
}: Props) {
  const focused = State === 'Focused';
  const theme = useTheme();
  const field = fieldPalette(theme);
  const styles = useMemo(() => StyleSheet.create({
    field: { width: '100%', height: 74, gap: 6 },
    input: {
      height: 48,
      borderRadius: field.radius,
      backgroundColor: field.fill,
      borderWidth: 1,
      borderColor: field.border,
      paddingHorizontal: 14,
      justifyContent: 'center',
    },
    inputFocused: { borderColor: field.focus },
    value: {
      fontFamily: 'Inter_400Regular',
      fontSize: 16,
      lineHeight: interAutoLineHeight(16),
      color: field.value,
      padding: 0,
      margin: 0,
    },
  }), [field]);
  return (
    <View style={styles.field}>
      <AppText size={14} weight="medium" leading={20} color={field.label}>
        {label}
      </AppText>
      <FocusRing focused={focused} radius={field.radius}>
        <View style={[styles.input, focused && styles.inputFocused]}>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            onFocus={onFocus}
            onBlur={onBlur}
            allowFontScaling={false}
            style={styles.value}
            placeholderTextColor={field.label}
          />
        </View>
      </FocusRing>
    </View>
  );
}
