import { FC, useRef, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { PanResponder, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { SvgProps } from 'react-native-svg';
import ArrowLeft from '../../../assets/figma/club-arrow-left.svg';
import ArrowRight from '../../../assets/figma/club-arrow-right.svg';
import Check from '../../../assets/figma/club-check.svg';
import Football from '../../../assets/figma/sport-football.svg';
import FootballLarge from '../../../assets/figma/sport-football-lg.svg';
import FootballChip from '../../../assets/figma/sport-football-chip.svg';
import Basketball from '../../../assets/figma/sport-basketball.svg';
import BasketballLarge from '../../../assets/figma/sport-basketball-lg.svg';
import Nfl from '../../../assets/figma/sport-nfl.svg';
import Boxing from '../../../assets/figma/sport-boxing.svg';
import Chess from '../../../assets/figma/sport-chess.svg';
import Pool from '../../../assets/figma/sport-pool.svg';
import Bowling from '../../../assets/figma/sport-bowling.svg';
import Archery from '../../../assets/figma/sport-archery.svg';
import { AppText } from '../../components/AppText';
import { ClubCtaBar } from '../../components/ClubCtaBar';
import { ClubSportChip } from '../../components/ClubSportChip';
import { ClubStepHeader } from '../../components/ClubStepHeader';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors, frame, radius } from '../../tokens';
import { runRequest } from '../../api/client';
import { saveClubSports } from '../../api/session';

type Sport = {
  id: string;
  name: string;
  Icon: FC<SvgProps>;
  width: number;
  height: number;
  Large?: FC<SvgProps>;
  Chip?: FC<SvgProps>;
};

const SPORTS: Sport[] = [
  { id: 'football', name: 'Football', Icon: Football, width: 40, height: 40, Large: FootballLarge, Chip: FootballChip },
  { id: 'basketball', name: 'Basketball', Icon: Basketball, width: 40, height: 40, Large: BasketballLarge },
  { id: 'nfl', name: 'NFL', Icon: Nfl, width: 42, height: 40 },
  { id: 'boxing', name: 'Boxing', Icon: Boxing, width: 42, height: 48 },
  { id: 'chess', name: 'Chess', Icon: Chess, width: 40, height: 48 },
  { id: 'pool', name: 'Pool', Icon: Pool, width: 40, height: 40 },
  { id: 'bowling', name: 'Bowling', Icon: Bowling, width: 30, height: 32 },
  { id: 'archery', name: 'Archery', Icon: Archery, width: 42, height: 40 },
];

const FOCUS = 140;
const LARGE = 132.8;

function sideSize(sport: Sport) {
  const scale = 40 / Math.max(sport.width, sport.height);
  return { width: sport.width * scale, height: sport.height * scale };
}

function centerX(offset: number) {
  const sign = Math.sign(offset);
  const distance = Math.abs(offset);
  if (distance === 0) return frame.width / 2;
  if (distance === 1) return frame.width / 2 + sign * 123;
  return frame.width / 2 + sign * (123 + (distance - 1) * 76);
}

function Glyph({
  Icon,
  nativeWidth,
  nativeHeight,
  width,
  height,
}: {
  Icon: FC<SvgProps>;
  nativeWidth: number;
  nativeHeight: number;
  width: number;
  height: number;
}) {
  const scale = width / nativeWidth;
  return (
    <View style={{ width, height }}>
      <View
        style={{
          position: 'absolute',
          width: nativeWidth,
          height: nativeHeight,
          left: (width - nativeWidth) / 2,
          top: (height - nativeHeight) / 2,
          transform: [{ scale }],
        }}
      >
        <Icon width={nativeWidth} height={nativeHeight} />
      </View>
    </View>
  );
}

function chipGlyph(sport: Sport) {
  if (sport.Chip) {
    const Chip = sport.Chip;
    return <Chip width={22} height={22} />;
  }
  const scale = 22 / Math.max(sport.width, sport.height);
  return (
    <Glyph
      Icon={sport.Icon}
      nativeWidth={sport.width}
      nativeHeight={sport.height}
      width={sport.width * scale}
      height={sport.height * scale}
    />
  );
}

function FocusedIcon({ sport }: { sport: Sport }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    if (sport.Large) {
    const Large = sport.Large;
    return (
      <View style={styles.largeSlot}>
        <Large width={LARGE} height={LARGE} />
      </View>
    );
  }
  const scale = LARGE / Math.max(sport.width, sport.height);
  const width = sport.width * scale;
  const height = sport.height * scale;
  return (
    <View style={{ position: 'absolute', left: (FOCUS - width) / 2, top: 14 }}>
      <Glyph
        Icon={sport.Icon}
        nativeWidth={sport.width}
        nativeHeight={sport.height}
        width={width}
        height={height}
      />
    </View>
  );
}

type Props = {
  initialIndex?: number;
  initialSelected?: string[];
};

export function SportsScreen({ initialIndex = 0, initialSelected = ['football'] }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [index, setIndex] = useState(initialIndex);
  const [selected, setSelected] = useState(initialSelected);
  const sport = SPORTS[index];
  const added = selected.includes(sport.id);

  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 16 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx <= -48) setIndex((current) => Math.min(SPORTS.length - 1, current + 1));
        else if (gesture.dx >= 48) setIndex((current) => Math.max(0, current - 1));
      },
    }),
  ).current;

  const picked = SPORTS.filter((item) => selected.includes(item.id));

  return (
    <PhoneScreen>
      <View style={styles.column}>
        <ClubStepHeader
          Step="2"
          onBack={() => router.push('/clubs/identity')}
          onStepPress={(step) => {
            if (step === 1) router.push('/clubs/identity');
          }}
        />
        <View style={styles.step}>
          <View style={styles.title}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textTertiary}>
              STEP 2 OF 4
            </AppText>
            <AppText size={26} weight="semibold" leading={32} tracking={-0.52} color={theme.text}>
              What do you play?
            </AppText>
            <AppText size={14} leading={20} color={theme.textSecondary}>
              Swipe to browse, tap the centre sport to add it. Pick as many as you play.
            </AppText>
          </View>
          <View style={styles.carousel} {...pan.panHandlers}>
            {[...SPORTS.map((item, itemIndex) => ({ item, itemIndex })).filter((entry) => entry.itemIndex !== index), { item: sport, itemIndex: index }].map(({ item, itemIndex }) => {
              const offset = itemIndex - index;
              const focused = offset === 0;
              const size = focused ? { width: FOCUS, height: FOCUS } : sideSize(item);
              const left = centerX(offset) - size.width / 2;
              const top = (focused ? 121 : 127) - size.height / 2;
              return (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={item.name}
                  onPress={() => (focused ? toggle(item.id) : setIndex(itemIndex))}
                  style={[styles.sport, { left, top, width: size.width, height: size.height }]}
                >
                  {focused ? (
                    <FocusedIcon sport={item} />
                  ) : (
                    <Glyph
                      Icon={item.Icon}
                      nativeWidth={item.width}
                      nativeHeight={item.height}
                      width={size.width}
                      height={size.height}
                    />
                  )}
                  {focused && selected.includes(item.id) ? (
                    <View style={styles.badge}>
                      <Check width={20} height={20} />
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
          <View style={styles.focus}>
            <View style={styles.picker}>
              <Pressable accessibilityRole="button" accessibilityLabel="Previous sport" onPress={() => setIndex((current) => Math.max(0, current - 1))} style={styles.arrow}>
                <ArrowLeft width={18} height={18} />
              </Pressable>
              <AppText
                size={24}
                weight="semibold"
                tracking={-0.48}
                color={theme.text}
                align="center"
                style={styles.sportName}
              >
                {sport.name}
              </AppText>
              <Pressable accessibilityRole="button" accessibilityLabel="Next sport" onPress={() => setIndex((current) => Math.min(SPORTS.length - 1, current + 1))} style={styles.arrow}>
                <ArrowRight width={18} height={18} />
              </Pressable>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => toggle(sport.id)}
              style={[styles.add, added ? styles.addOn : styles.addOff]}
            >
              <AppText size={14} weight="semibold" color={theme.text}>
                {added ? 'Added · tap to remove' : 'Add to team'}
              </AppText>
            </Pressable>
            <View style={styles.dots}>
              {SPORTS.map((item, itemIndex) => (
                <View key={item.id} style={itemIndex === index ? styles.dotOn : styles.dot} />
              ))}
            </View>
          </View>
          <View style={styles.picked}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textSecondary}>
              {picked.length} SELECTED
            </AppText>
            <View style={styles.chips}>
              {picked.map((item) => (
                <ClubSportChip key={item.id} label={item.name} sport={chipGlyph(item)} />
              ))}
            </View>
          </View>
        </View>
      </View>
      <ClubCtaBar
        State={selected.length > 0 ? 'Enabled' : 'Disabled'}
        onPress={() => {
          const names = SPORTS.filter((item) => selected.includes(item.id)).map((item) => item.name);
          void runRequest(() => saveClubSports(names)).then((ok) => {
            if (ok) router.push('/clubs/home-turf');
          });
        }}
        style={styles.cta}
      />
    </PhoneScreen>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  column: {
    paddingTop: 62,
    paddingHorizontal: 20,
    gap: 24,
  },
  step: {
    gap: 28,
  },
  title: {
    gap: 6,
  },
  carousel: {
    width: frame.width,
    height: 242,
    marginLeft: -20,
    overflow: 'hidden',
  },
  sport: {
    position: 'absolute',
    overflow: 'visible',
  },
  largeSlot: {
    position: 'absolute',
    left: 3.6,
    top: 14,
  },
  badge: {
    position: 'absolute',
    left: 99,
    top: 13,
    width: 34,
    height: 34,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: colors['Blue/blue-500'],
    borderWidth: 3,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focus: {
    width: 252,
    alignSelf: 'center',
    alignItems: 'center',
    gap: 14,
  },
  picker: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrow: {
    width: 40,
    height: 40,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sportName: {
    width: 140,
  },
  add: {
    height: 40,
    paddingHorizontal: 18,
    borderRadius: radius['Radius/radius-full'],
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addOff: {
    backgroundColor: colors['Blue/blue-500'],
    borderColor: colors['Blue/blue-500'],
  },
  addOn: {
    backgroundColor: 'transparent',
    borderColor: colors['Blue/blue-500'],
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surfaceMuted,
  },
  dotOn: {
    width: 18,
    height: 6,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.accent,
  },
  picked: {
    gap: 10,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cta: {
    position: 'absolute',
    top: 744,
    left: 0,
  },
});
}
