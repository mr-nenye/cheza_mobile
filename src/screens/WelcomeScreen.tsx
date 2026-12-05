import { useMemo } from 'react';
import { Image, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';
import { PhoneScreen } from '../components/PhoneScreen';
import { colors } from '../tokens';
import { runRequest } from '../api/client';
import { continueWithApple, continueWithGoogle } from '../api/session';
import { sportArt } from './discover/sports';

const tiles = require('../../assets/figma/map-tiles-splash.png');

export function WelcomeScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <PhoneScreen>
      <View style={styles.hero}>
        <Image source={tiles} style={styles.tiles} />
        <LinearGradient
          colors={[theme.scrim20, theme.scrim0, theme.canvas]}
          locations={[0, 0.4, 1]}
          style={StyleSheet.absoluteFill}
        />
        <Image source={sportArt.chess} style={[styles.float, styles.chess]} />
        <Image source={sportArt.boxing} style={[styles.float, styles.boxing]} />
        <Image source={sportArt.archery} style={[styles.float, styles.archery]} />
        <View style={styles.cardWrap}>
          <View style={styles.sticker}>
            <Image source={sportArt.basketball} style={styles.stickerArt} />
            <AppText size={14} weight="bold" color={theme.ink}>
              Basketball
            </AppText>
          </View>
          <View style={styles.card}>
            <AppText size={20} weight="semibold" leading={26} tracking={-0.4} color={theme.ink}>
              Friday Night Run
            </AppText>
            <AppText size={13} leading={18} color={colors['Neutral/slate-600']}>
              Pickup · Pier 2 Courts
            </AppText>
            <View style={styles.facts}>
              <Fact label="WHEN" value="6:00 PM" />
              <Fact label="SPOTS" value="3 left" />
              <Fact label="COST" value="Free" />
            </View>
            <View style={styles.track}>
              <View style={styles.fill} />
            </View>
          </View>
        </View>
        <View style={styles.live}>
          <Image source={sportArt.football} style={styles.liveArt} />
          <View style={styles.liveMark}>
            <View style={styles.dot} />
            <AppText size={11} weight="bold" color={colors['Red/red-500']}>
              LIVE
            </AppText>
          </View>
          <AppText size={13} weight="semibold" color={theme.ink}>
            Kips Bay 2–1 Harlem
          </AppText>
        </View>
        <Pressable style={styles.skip} onPress={() => router.push('/map')}>
          <AppText size={14} weight="semibold" color={theme.text}>
            Skip
          </AppText>
        </Pressable>
      </View>
      <View style={styles.body}>
        <View style={styles.heading}>
          <AppText size={32} weight="semibold" leading={40} tracking={-0.8} color={theme.text}>
            Find a game tonight
          </AppText>
          <AppText size={16} leading={24} tracking={-0.4} color={theme.textSecondary}>
            Pickup runs, leagues, and tournaments across the city. Browse freely. You only need an account to join or host.
          </AppText>
        </View>
        <View style={styles.actions}>
          {Platform.OS === 'android' ? null : (
            <Button
              label="Continue with Apple"
              Variant="White"
              onPress={() => {
                void runRequest(() => continueWithApple()).then((ok) => {
                  if (ok) router.replace('/map');
                });
              }}
            />
          )}
          <Button
            label="Continue with Google"
            Variant="Dark"
            style={styles.google}
            onPress={() => {
              void runRequest(() => continueWithGoogle()).then((ok) => {
                if (ok) router.replace('/map');
              });
            }}
          />
          <Button label="Sign up with email" onPress={() => router.push('/sign-up')} />
          <View style={styles.loginRow}>
            <AppText size={14} leading={20} color={theme.textSecondary}>
              Already have an account?
            </AppText>
            <Pressable onPress={() => router.push('/login')}>
              <AppText size={14} weight="semibold" leading={20} color={theme.link}>
                Log in
              </AppText>
            </Pressable>
          </View>
          <Pressable style={styles.explore} onPress={() => router.push('/map')}>
            <AppText size={15} weight="semibold" color={theme.textSoft}>
              Explore without an account
            </AppText>
          </Pressable>
        </View>
      </View>
    </PhoneScreen>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.fact}>
      <AppText size={11} weight="medium" tracking={0.22} color={theme.textTertiary}>
        {label}
      </AppText>
      <AppText size={13} weight="semibold" color={theme.ink}>
        {value}
      </AppText>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  hero: {
    height: 400,
    overflow: 'hidden',
  },
  tiles: {
    position: 'absolute',
    left: -60,
    top: -20,
    width: 512,
    height: 1024,
  },
  float: {
    position: 'absolute',
    width: 30,
    height: 30,
  },
  chess: { left: 40, top: 92, transform: [{ rotate: '-12deg' }] },
  boxing: { left: 342, top: 104, transform: [{ rotate: '10deg' }] },
  archery: { left: 316, top: 340, width: 34, height: 34, transform: [{ rotate: '8deg' }] },
  cardWrap: {
    position: 'absolute',
    left: 66,
    top: 112,
    width: 270,
    transform: [{ rotate: '-6deg' }],
  },
  sticker: {
    position: 'absolute',
    top: -16,
    alignSelf: 'center',
    left: 74,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: theme.paper,
    borderRadius: 999,
    paddingLeft: 4,
    paddingRight: 12,
    paddingVertical: 4,
    transform: [{ rotate: '-8deg' }],
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    shadowOpacity: 0.25,
  },
  stickerArt: { width: 24, height: 24 },
  card: {
    backgroundColor: theme.paper,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 14,
    gap: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowRadius: 24,
    shadowOpacity: 0.35,
  },
  facts: {
    flexDirection: 'row',
    gap: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors['Neutral/slate-200'],
    paddingVertical: 10,
    marginTop: 10,
  },
  fact: { flex: 1, gap: 2 },
  track: {
    height: 6,
    borderRadius: 999,
    backgroundColor: colors['Neutral/slate-200'],
    marginTop: 12,
    overflow: 'hidden',
  },
  fill: { width: '70%', height: 6, backgroundColor: colors['Orange/orange-500'] },
  live: {
    position: 'absolute',
    left: 38,
    top: 314,
    height: 40,
    borderRadius: 999,
    backgroundColor: theme.paper,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 6,
    paddingRight: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    shadowOpacity: 0.5,
    transform: [{ rotate: '-2deg' }],
  },
  liveArt: { width: 24, height: 24 },
  liveMark: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors['Red/red-500'] },
  skip: {
    position: 'absolute',
    left: 322,
    top: 58,
    width: 60,
    height: 34,
    borderRadius: 999,
    backgroundColor: 'rgba(24,27,37,0.72)',
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    paddingTop: 8,
    paddingHorizontal: 24,
    gap: 28,
  },
  heading: { gap: 8 },
  actions: { gap: 12 },
  google: { height: 54 },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    paddingTop: 4,
  },
  explore: { height: 44, alignItems: 'center', justifyContent: 'center' },
});
}
