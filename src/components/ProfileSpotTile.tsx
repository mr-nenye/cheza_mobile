import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import { AppText } from './AppText';
import { colors } from '../tokens';

export type SpotSide = {
  mark: string;
  name: string;
  score?: string;
  color: string;
  markColor?: string;
  /** win is the bold theme.text theme.border. lose is the quieter theme.border. even stays theme.text at medium. */
  tone?: 'win' | 'lose' | 'even';
};

type Props = {
  status: string;
  statusColor: string;
  dot: string;
  when: string;
  home: SpotSide;
  away: SpotSide;
};

/** Horizontal profile event tile. The row scrolls; this tile is 214 wide. */
export function ProfileSpotTile({ status, statusColor, dot, when, home, away }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.card}>
      <View style={styles.head}>
        <View style={styles.status}>
          <View style={[styles.dot, { backgroundColor: dot }]} />
          <AppText size={13} weight="medium" color={statusColor} tracking={-0.0762}>
            {status}
          </AppText>
        </View>
        <AppText size={13} weight="medium" color={theme.textTertiary} tracking={-0.0762}>
          {when}
        </AppText>
      </View>
      <View style={styles.rule} />
      <Side side={home} />
      <Side side={away} />
    </View>
  );
}

function Side({ side }: { side: SpotSide }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const tone = side.tone ?? 'even';
  const win = tone === 'win';
  const lose = tone === 'lose';
  return (
    <View style={styles.side}>
      <View style={[styles.badge, { backgroundColor: side.color }]}>
        <AppText size={9} weight="bold" color={side.markColor ?? colors['Neutral Colors/neutral 950']} tracking={0.347}>
          {side.mark}
        </AppText>
      </View>
      <AppText
        size={17}
        weight={win ? 'bold' : 'medium'}
        leading={22}
        tracking={-0.2616}
        color={lose ? theme.textSoft : theme.text}
        style={styles.team}
      >
        {side.name}
      </AppText>
      {side.score != null ? (
        <AppText
          size={17}
          weight={win ? 'bold' : 'medium'}
          leading={22}
          tracking={-0.4316}
          color={win ? theme.text : theme.textTertiary}
        >
          {side.score}
        </AppText>
      ) : null}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  card: {
    width: 214,
    borderRadius: 20,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    paddingTop: 14,
    paddingBottom: 16,
    paddingHorizontal: 16,
    gap: 14,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 9999,
  },
  rule: {
    height: 1,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: theme.surfaceMuted,
  },
  side: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  team: {
    flex: 1,
  },
});
}
