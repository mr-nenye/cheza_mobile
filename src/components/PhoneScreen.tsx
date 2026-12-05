import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { IosHomeIndicator } from './IosHomeIndicator';
import { IosStatusBar, StatusBarTheme } from './IosStatusBar';
import { frame } from '../tokens';
import { themes, useTheme } from '../theme';

type Props = {
  children: ReactNode;
  Theme?: StatusBarTheme;
};

export function PhoneScreen({ children, Theme }: Props) {
  const app = useTheme();
  const mode = Theme ?? app.status;
  const canvas = mode === 'Light' ? themes.light.canvas : themes.dark.canvas;
  return (
    <View style={[styles.screen, { backgroundColor: canvas }]}>
      {children}
      <View style={styles.status} pointerEvents="none">
        <IosStatusBar Theme={mode} />
      </View>
      <View style={styles.home} pointerEvents="none">
        <IosHomeIndicator Theme={mode} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    width: frame.width,
    height: frame.height,
    overflow: 'hidden',
    borderRadius: frame.radius,
  },
  status: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  home: {
    position: 'absolute',
    top: 840,
    left: 0,
  },
});
