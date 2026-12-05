import { ReactNode, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Image, ImageSourcePropType, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Football from '../../../assets/figma/sport-football-row.svg';
import Basketball from '../../../assets/figma/event-sport-basketball.svg';
import Pool from '../../../assets/figma/event-sport-pool.svg';
import Chess from '../../../assets/figma/event-sport-chess.svg';
import HeroBall from '../../../assets/figma/sport-football-hero.svg';
import Champion from '../../../assets/figma/event-icon-champion-20.svg';
import Arrow from '../../../assets/figma/event-arrow-right-12.svg';
import { AppText } from '../AppText';
import { colors } from '../../tokens';

const blue = colors['Blue/blue-500'];
const green = colors['Green/green-500'];
const purple = colors['Purple/purple-500'];

export type SetupSport = 'Football' | 'Basketball' | 'Pool' | 'Chess';

const kinds: Record<SetupSport, string> = {
  Football: 'Team sport · Teams compete',
  Basketball: 'Team sport · Teams compete',
  Pool: 'Individual sport · Players compete',
  Chess: 'Individual sport · Players compete',
};

function Mark({ sport }: { sport: SetupSport }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  if (sport === 'Football') {
    return (
      <View style={styles.mark}>
        <View style={{ position: 'absolute', top: 2.8 }}>
          <Football />
        </View>
      </View>
    );
  }
  if (sport === 'Basketball') {
    return (
      <View style={styles.mark}>
        <View style={{ position: 'absolute', top: 2.8 }}>
          <Basketball />
        </View>
      </View>
    );
  }
  if (sport === 'Pool') {
    return (
      <View style={styles.mark}>
        <View style={{ position: 'absolute', top: 2.8 }}>
          <Pool />
        </View>
      </View>
    );
  }
  return (
    <View style={styles.mark}>
      <View style={{ position: 'absolute', left: 2.33 }}>
        <Chess />
      </View>
    </View>
  );
}

export function EventSportRow({ sport }: { sport: SetupSport }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.sportRow}>
      <View style={styles.well}>
        <Mark sport={sport} />
      </View>
      <View style={styles.sportCopy}>
        <AppText size={14} weight="semibold" color={theme.text}>
          {sport}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {kinds[sport]}
        </AppText>
      </View>
      <Pressable onPress={() => router.push('/events/pick-sport')}>
        <AppText size={13} weight="semibold" color={theme.link}>
          Change
        </AppText>
      </Pressable>
    </View>
  );
}

export function EventHero({
  eyebrow,
  title,
  subtitle,
  height,
  ballLeft,
  ballTop,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  height: number;
  ballLeft: number;
  ballTop: number;
}) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={[styles.hero, { height }]}>
      <View style={[styles.heroBall, { left: ballLeft, top: ballTop }]}>
        <View style={styles.heroArt}>
          <HeroBall />
        </View>
      </View>
      <View style={styles.heroPill}>
        <AppText size={12} weight="semibold" color={theme.text}>
          {eyebrow}
        </AppText>
      </View>
      <View style={styles.heroText}>
        <AppText size={24} weight="semibold" color={theme.text} leading={30} tracking={-0.48}>
          {title}
        </AppText>
        <AppText size={13} weight="medium" color="rgba(255,255,255,0.85)" leading={18}>
          {subtitle}
        </AppText>
      </View>
    </View>
  );
}

export function EventDetails({ rows }: { rows: { label: string; value: string }[] }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.details}>
      {rows.map((row, index) => (
        <View key={row.label} style={[styles.detailRow, index > 0 && styles.detailRule]}>
          <AppText size={13} color={theme.textSecondary} style={styles.detailLabel}>
            {row.label}
          </AppText>
          <AppText size={14} weight="medium" color={theme.text} leading={20} style={styles.detailValue}>
            {row.value}
          </AppText>
        </View>
      ))}
    </View>
  );
}

export function EditRow({ onSetup, onDetails }: { onSetup: () => void; onDetails: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <View style={styles.editRow}>
      <Pressable onPress={onSetup} style={styles.edit}>
        <AppText size={14} weight="semibold" color={theme.textSoft}>
          Edit setup
        </AppText>
      </Pressable>
      <Pressable onPress={onDetails} style={styles.edit}>
        <AppText size={14} weight="semibold" color={theme.textSoft}>
          Edit details
        </AppText>
      </Pressable>
    </View>
  );
}

export function TeamRow({
  source,
  title,
  sub,
  ring,
  selected,
  onPress,
  trailing,
}: {
  source: ImageSourcePropType;
  title: string;
  sub: string;
  ring?: string;
  selected?: boolean;
  onPress?: () => void;
  trailing: ReactNode;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable onPress={onPress} style={[styles.team, selected ? styles.teamOn : styles.teamOff]}>
      <Image source={source} style={[styles.avatar, ring ? { borderColor: ring, borderWidth: 2 } : null]} />
      <View style={styles.sportCopy}>
        <AppText size={14} weight="semibold" color={theme.text}>
          {title}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {sub}
        </AppText>
      </View>
      {trailing}
    </Pressable>
  );
}

type Stage = { label: string; count: number; color: string; flex: number };

export function StructurePreview({
  fixtures,
  stages,
  title,
  body,
  arrows = true,
}: {
  fixtures: string;
  stages: Stage[];
  title: string;
  body: string;
  arrows?: boolean;
}) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.structure}>
      <View style={styles.preview}>
        <View style={styles.previewHead}>
          <AppText size={11} weight="semibold" color={theme.textTertiary} tracking={0.88}>
            STRUCTURE PREVIEW
          </AppText>
          <AppText size={13} weight="semibold" color={theme.link}>
            {fixtures}
          </AppText>
        </View>
        <View style={styles.stages}>
          {stages.map((stage, index) => (
            <View key={stage.label} style={[styles.stageSlot, { flex: stage.flex }]}>
              {arrows && index > 0 ? (
                <View style={styles.arrow}>
                  <Arrow />
                </View>
              ) : null}
              <View style={styles.stageBody}>
                <View style={styles.blocks}>
                  {Array.from({ length: stage.count }, (_, block) => (
                    <View key={block} style={[styles.block, { backgroundColor: stage.color }]} />
                  ))}
                </View>
                <AppText
                  size={10}
                  weight="semibold"
                  color={theme.textTertiary}
                  tracking={0.4}
                  style={styles.stageLabel}
                  numberOfLines={1}
                >
                  {stage.label}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.formatRow}>
        <View style={styles.formatIcon}>
          <Champion />
        </View>
        <View style={styles.formatCopy}>
          <AppText size={15} weight="semibold" color={theme.text}>
            {title}
          </AppText>
          <AppText size={12} color={theme.textSecondary} leading={16}>
            {body}
          </AppText>
        </View>
      </View>
    </View>
  );
}

export const blockBlue = blue;
export const blockPurple = purple;
export const blockGreen = green;

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  mark: { width: 28, height: 28 },
  sportRow: {
    height: 62,
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    paddingLeft: 10,
    paddingRight: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  well: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sportCopy: { flex: 1 },
  hero: {
    borderRadius: 24,
    backgroundColor: green,
    overflow: 'hidden',
    padding: 20,
    justifyContent: 'flex-end',
    gap: 28,
  },
  heroBall: { position: 'absolute', width: 150, height: 150, opacity: 0.9 },
  heroArt: { position: 'absolute', top: 15, left: 0 },
  heroPill: {
    alignSelf: 'flex-start',
    height: 24,
    paddingHorizontal: 10,
    borderRadius: 9999,
    backgroundColor: 'rgba(14,16,23,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: { width: 240, gap: 4 },
  details: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  detailRow: { flexDirection: 'row', gap: 16, paddingVertical: 14 },
  detailRule: { borderTopWidth: 1, borderTopColor: theme.surfaceMuted },
  detailLabel: { width: 76 },
  detailValue: { flex: 1 },
  editRow: { flexDirection: 'row', gap: 8 },
  edit: {
    flex: 1,
    height: 44,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  team: {
    height: 62,
    borderRadius: 14,
    borderWidth: 1,
    paddingLeft: 10,
    paddingRight: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: theme.surface,
  },
  teamOn: { borderColor: blue },
  teamOff: { borderColor: theme.surfaceMuted },
  avatar: { width: 40, height: 40, borderRadius: 12 },
  structure: {
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: theme.surface,
  },
  preview: { backgroundColor: '#0e1017', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 16, gap: 14 },
  previewHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  stages: { flexDirection: 'row', alignItems: 'flex-start' },
  stageSlot: { flexDirection: 'row', alignItems: 'flex-start' },
  stageBody: { flex: 1 },
  arrow: { width: 12, height: 22, marginHorizontal: 6, alignItems: 'center', justifyContent: 'center' },
  blocks: { flexDirection: 'row', gap: 3, height: 22 },
  block: { flex: 1, height: 22, borderRadius: 4 },
  stageLabel: { marginTop: 8, textTransform: 'uppercase' },
  formatRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingVertical: 14, alignItems: 'center' },
  formatIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formatCopy: { flex: 1, gap: 2 },
});
}
