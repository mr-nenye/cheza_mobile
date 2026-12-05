import { useMemo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import Search from '../../assets/figma/club-search.svg';
import { interAutoLineHeight } from '../tokens';

export type ClubPeopleSearchState = 'Placeholder' | 'Filled';

type Props = {
  State?: ClubPeopleSearchState;
  value?: string;
  onChangeText?: (value: string) => void;
};

export function ClubPeopleSearch({ State, value = '', onChangeText }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const filled = State ? State === 'Filled' : value.length > 0;
  return (
    <View style={styles.field}>
      <Search width={16} height={16} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={filled ? undefined : 'Search people on Cheza'}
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
    height: 44,
    width: '100%',
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 0,
    margin: 0,
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    lineHeight: interAutoLineHeight(14),
  },
});
}
