import { useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { AppText } from './AppText';
import { fieldPalette, FocusRing } from './FocusRing';
import { interAutoLineHeight } from '../tokens';
import { useTheme } from '../theme';

export type PasswordVisibility = 'Hidden' | 'Shown';

type Props = {
  label?: string;
  value?: string;
  Visibility?: PasswordVisibility;
  State?: 'Default' | 'Focused';
  onChangeText?: (value: string) => void;
  onToggleVisibility?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
};

export function PasswordField({
  label = 'Password',
  value = '',
  Visibility = 'Hidden',
  State = 'Default',
  onChangeText,
  onToggleVisibility,
  onFocus,
  onBlur,
}: Props) {
  const focused = State === 'Focused';
  const shown = Visibility === 'Shown';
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
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    inputFocused: { borderColor: field.focus },
    value: {
      flex: 1,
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
            secureTextEntry={!shown}
            allowFontScaling={false}
            style={styles.value}
          />
          <Pressable onPress={onToggleVisibility} hitSlop={8}>
            <AppText size={14} weight="medium" color={field.toggle}>
              {shown ? 'Hide' : 'Show'}
            </AppText>
          </Pressable>
        </View>
      </FocusRing>
    </View>
  );
}
