import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import Shift from '../../assets/figma/key-shift.svg';
import Delete from '../../assets/figma/key-delete.svg';
import Return from '../../assets/figma/key-return.svg';
import { AppText } from './AppText';

const row1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
const row2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
const row3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

function Key({ children, width }: { children?: ReactNode; width?: number }) {
  return <View style={[styles.key, width != null ? { width, flex: undefined } : null]}>{children}</View>;
}

function Letter({ children }: { children: string }) {
  return (
    <Key>
      <AppText size={25} color="rgba(255,255,255,0.7)">
        {children}
      </AppText>
    </Key>
  );
}

/**
 * iOS/Keyboard 365:10637.
 * Backdrop blur radius in Figma is 6px. BlurView intensity is not that unit;
 * intensity 6 is the starting value and is adjusted against the screenshot diff.
 * The inset highlight (1.5px 1.5px 1px rgba(255,255,255,0.15)) is a 1.5px
 * top and left border, because React Native has no inset shadow.
 */
export function IosKeyboard() {
  return (
    <View style={styles.shell}>
      <BlurView intensity={6} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={styles.fill} />
      <View style={styles.inset} pointerEvents="none" />
      <View style={styles.suggestions}>
        <AppText size={17} leading={22} color="rgba(255,255,255,0.6)" align="center" style={styles.suggestion}>
          {'"The"'}
        </AppText>
        <View style={styles.divider} />
        <AppText size={17} leading={22} color="rgba(255,255,255,0.6)" align="center" style={styles.suggestion}>
          the
        </AppText>
        <View style={styles.divider} />
        <AppText size={17} leading={22} color="rgba(255,255,255,0.6)" align="center" style={styles.suggestion}>
          to
        </AppText>
      </View>
      <View style={styles.keys}>
        <View style={styles.row}>
          {row1.map((letter) => (
            <Letter key={letter}>{letter}</Letter>
          ))}
        </View>
        <View style={[styles.row, styles.rowHome]}>
          {row2.map((letter) => (
            <Letter key={letter}>{letter}</Letter>
          ))}
        </View>
        <View style={[styles.row, styles.rowShift]}>
          <Key width={45}>
            <Shift width={19} height={17} />
          </Key>
          <View style={styles.letters}>
            {row3.map((letter) => (
              <Letter key={letter}>{letter}</Letter>
            ))}
          </View>
          <Key width={45}>
            <Delete width={23} height={17} />
          </Key>
        </View>
        <View style={[styles.row, styles.rowBottom]}>
          <Key width={92.25}>
            <AppText size={18} color="rgba(255,255,255,0.7)">
              ABC
            </AppText>
          </Key>
          <Key />
          <View style={[styles.key, styles.returnKey]}>
            <Return width={20} height={14} />
          </View>
        </View>
      </View>
      <View style={styles.spacer} />
    </View>
  );
}

const keyShadow = {
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 1 },
  shadowRadius: 0,
  shadowOpacity: 0.08,
} as const;

const styles = StyleSheet.create({
  shell: {
    width: 402,
    height: 319,
    borderRadius: 27,
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
    paddingTop: 11,
    paddingBottom: 2,
    alignItems: 'center',
  },
  fill: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(120,120,128,0.14)',
  },
  inset: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 27,
  },
  suggestions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingTop: 8,
    paddingBottom: 13,
    paddingHorizontal: 22,
    width: '100%',
  },
  suggestion: {
    flex: 1,
  },
  divider: {
    width: 1,
    height: 25,
    backgroundColor: 'rgba(204,204,204,0.3)',
  },
  keys: {
    width: '100%',
    gap: 13,
    paddingHorizontal: 6.5,
  },
  row: {
    flexDirection: 'row',
    gap: 6.5,
    width: '100%',
  },
  rowHome: {
    paddingHorizontal: 20,
  },
  rowShift: {
    gap: 14.25,
  },
  rowBottom: {
    gap: 6,
  },
  letters: {
    flex: 1,
    flexDirection: 'row',
    gap: 6.5,
  },
  key: {
    flex: 1,
    height: 42,
    borderRadius: 8.5,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    ...keyShadow,
  },
  returnKey: {
    width: 92.25,
    flex: undefined,
    backgroundColor: '#0088ff',
  },
  spacer: {
    height: 56,
    width: '100%',
  },
});
