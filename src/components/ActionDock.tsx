import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import Add from '../../assets/figma/icon-add.svg';
import { useCheza } from '../api/session';
import { colors } from '../tokens';
import { FloatingNav, NavActive } from './FloatingNav';

type Props = {
  Active: NavActive;
  /** Profile and Discover frames fade the dock into the page. */
  fade?: boolean;
};

export function ActionDock({ Active, fade = false }: Props) {
  const theme = useTheme();
  const account = useCheza();
  const row = (
    <View style={[styles.row, account.token ? null : styles.rowGuest]}>
      <FloatingNav Active={Active} />
      {account.token ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Add" style={styles.add}>
          <Add />
        </Pressable>
      ) : null}
    </View>
  );

  if (!fade) {
    return <View style={styles.plain}>{row}</View>;
  }

  return (
    <LinearGradient
      colors={[theme.scrim0, theme.canvas, theme.canvas]}
      locations={[0, 0.45, 1]}
      style={styles.fade}
      pointerEvents="box-none"
    >
      {row}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fade: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 402,
    height: 148,
    paddingTop: 40,
    paddingBottom: 34,
    paddingHorizontal: 20,
  },
  plain: {
    position: 'absolute',
    left: 20,
    top: 766,
    width: 362,
  },
  row: {
    width: 362,
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowGuest: {
    justifyContent: 'center',
  },
  add: {
    width: 74,
    height: 74,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
