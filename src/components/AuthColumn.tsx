import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

type Props = {
  top: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
};

/** Auth column: pt 62, pb 44, px 24, gap 28, height 874. */
export function AuthColumn({ top, children, footer }: Props) {
  return (
    <View style={styles.column}>
      {top}
      {children}
      <View style={styles.spacer} />
      {footer}
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    height: 874,
    paddingTop: 62,
    paddingBottom: 44,
    paddingHorizontal: 24,
    gap: 28,
  },
  spacer: {
    flex: 1,
  },
});
