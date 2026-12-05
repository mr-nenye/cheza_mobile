import { useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import Pin from '../../assets/figma/club-pin.svg';
import { interAutoLineHeight } from '../tokens';

export type ClubVenueSearchState = 'Placeholder' | 'Filled';

type Props = {
  State?: ClubVenueSearchState;
  value?: string;
  onChangeText?: (value: string) => void;
};

export function ClubVenueSearch({ State, value = '', onChangeText }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const filled = State ? State === 'Filled' : value.length > 0;
  return (
    <View style={styles.field}>
      <Pin width={18} height={18} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={filled ? undefined : 'Search a court, field or venue'}
        placeholderTextColor={theme.textTertiary}
        allowFontScaling={false}
        autoCapitalize="none"
        autoCorrect={false}
        style={[styles.input, { color: filled ? theme.text : theme.textTertiary }]}
      />
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  field: {
    height: 52,
    width: '100%',
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 0,
    margin: 0,
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
    lineHeight: interAutoLineHeight(15),
  },
});
}
