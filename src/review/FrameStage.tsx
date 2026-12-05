import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { frame } from '../tokens';

/** Clips a screen to the 402×874 Figma frame for capture. */
export function FrameStage({ children }: { children: ReactNode }) {
  return (
    <View style={styles.stage}>
      <View style={styles.frame}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  frame: {
    width: frame.width,
    height: frame.height,
    borderRadius: frame.radius,
    overflow: 'hidden',
  },
});
