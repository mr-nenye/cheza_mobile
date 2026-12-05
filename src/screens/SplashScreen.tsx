import { useEffect } from 'react';
import { useTheme } from '../theme';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { LogoMark } from '../components/LogoMark';
import { PhoneScreen } from '../components/PhoneScreen';
import { SplashScrim } from '../components/SplashScrim';

const tiles = require('../../assets/figma/map-tiles-splash.png');

export function SplashScreen() {
const theme = useTheme();
    useEffect(() => {
    const timer = setTimeout(() => router.replace('/welcome'), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <PhoneScreen>
      <Pressable style={StyleSheet.absoluteFill} onPress={() => router.replace('/welcome')}>
        <Image source={tiles} style={styles.tiles} />
        <SplashScrim />
        <View style={styles.brand}>
          <LogoMark />
          <View style={styles.wordmark}>
            <AppText size={40} weight="semibold" leading={48} tracking={-1.2} color={theme.text}>
              Cheza
            </AppText>
            <AppText size={14} leading={20} color={theme.textSecondary}>
              The places locals actually go
            </AppText>
          </View>
        </View>
      </Pressable>
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  tiles: {
    position: 'absolute',
    left: -40,
    top: -40,
    width: 512,
    height: 1024,
    opacity: 0.55,
  },
  brand: {
    position: 'absolute',
    left: 105.5,
    top: 357,
    alignItems: 'center',
    gap: 16,
  },
  wordmark: {
    alignItems: 'center',
    gap: 4,
  },
});
