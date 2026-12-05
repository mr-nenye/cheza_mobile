import { Pressable, StyleSheet } from 'react-native';
import Apple from '../../assets/figma/logo-apple.svg';
import Google from '../../assets/figma/logo-google.svg';
import { AppText } from './AppText';
import { colors, shadows } from '../tokens';

type Props = {
  company: 'Apple' | 'Google';
  onPress?: () => void;
};

export function SocialButton({ company, onPress }: Props) {
  const apple = company === 'Apple';
  return (
    <Pressable onPress={onPress} style={[styles.button, apple ? styles.apple : styles.google]}>
      {apple ? <Apple width={20} height={20} /> : <Google width={20} height={20} />}
      <AppText
        size={16}
        weight="semibold"
        leading={20}
        tracking={-0.096}
        color={apple ? colors['static/static-white'] : colors['text/strong-950']}
      >
        {apple ? 'Continue with Apple' : 'Continue with Google'}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    width: '100%',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingLeft: 10,
    paddingRight: 16,
    paddingVertical: 10,
  },
  apple: {
    backgroundColor: '#000000',
  },
  google: {
    backgroundColor: colors['bg/white-0'],
    borderWidth: 1,
    borderColor: colors['stroke/soft-200'],
    ...shadows['regular-shadow/x-small'],
  },
});
