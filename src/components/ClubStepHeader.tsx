import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../theme';
import Chevron from '../../assets/figma/club-chevron-left.svg';
import { AppText } from './AppText';
import { StepTrack } from './motion';
import { radius } from '../tokens';

export type ClubStep = '1' | '2' | '3' | '4';

type Props = {
  Step?: ClubStep;
  onBack?: () => void;
  onSkip?: () => void;
  onStepPress?: (step: number) => void;
};

export function ClubStepHeader({ Step = '1', onBack, onSkip, onStepPress }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const current = Number(Step);
  return (
    <View style={styles.header}>
      <View style={styles.top}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} style={styles.back}>
          <Chevron width={20} height={20} />
        </Pressable>
        <AppText size={17} weight="semibold" color={theme.text}>
          New team or club
        </AppText>
        <Pressable
          accessibilityRole="button"
          disabled={Step !== '3'}
          onPress={onSkip}
          style={styles.skip}
        >
          <AppText
            size={14}
            weight="medium"
            color={theme.textSecondary}
            align="right"
            style={{ opacity: Step === '3' ? 1 : 0 }}
          >
            Skip
          </AppText>
        </Pressable>
      </View>
      <StepTrack current={current} total={4} onStep={onStepPress} />
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  header: {
    width: '100%',
    gap: 18,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skip: {
    width: 44,
    alignItems: 'flex-end',
  },
  progress: {
    flexDirection: 'row',
    gap: 6,
  },
  segment: {
    flex: 1,
    height: 4,
    borderRadius: radius['Radius/radius-full'],
  },
});
}
