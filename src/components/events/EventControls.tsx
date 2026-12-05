import { ReactNode, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Pressable, StyleSheet, TextInput, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import ArrowLeft from '../../../assets/figma/event-arrow-left.svg';
import ToggleOff from '../../../assets/figma/event-toggle-off.svg';
import ToggleOn from '../../../assets/figma/event-toggle-on.svg';
import Minus from '../../../assets/figma/event-icon-minus.svg';
import Plus from '../../../assets/figma/event-icon-plus.svg';
import Users from '../../../assets/figma/event-icon-users.svg';
import Swords from '../../../assets/figma/event-icon-swords.svg';
import Repeat from '../../../assets/figma/event-icon-repeat.svg';
import Champion from '../../../assets/figma/event-icon-champion.svg';
import { AppText } from '../AppText';
import { PressScale, StepTrack, tap } from '../motion';
import { colors, radius } from '../../tokens';

const blue = colors['Blue/blue-500'];

export function EventStepHeader({ step, total, onBack }: { step: string; total: string; onBack?: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  const count = Number(total);
  const current = Number(step);
  return (
    <View style={styles.header}>
      <View style={styles.headerRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onBack ?? (() => router.back())}
          style={styles.back}
        >
          <ArrowLeft />
        </Pressable>
        <AppText size={17} weight="semibold" color={theme.text}>
          New event
        </AppText>
        <View style={styles.spacer} />
      </View>
      <StepTrack current={current} total={count} />
    </View>
  );
}

export function EventTitle({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.title}>
      <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.48} style={styles.upper}>
        {kicker}
      </AppText>
      <AppText size={26} weight="semibold" color={theme.text} leading={32} tracking={-0.52}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText size={14} color={theme.textSecondary} leading={20}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
}

export function SectionLabel({ children }: { children: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48} style={styles.upper}>
      {children}
    </AppText>
  );
}

type PillProps = {
  label: string;
  Selected?: 'On' | 'Off';
  Size?: 'Regular' | 'Small';
  onPress?: () => void;
};

export function EventPill({ label, Selected = 'Off', Size = 'Regular', onPress }: PillProps) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const on = Selected === 'On';
  const small = Size === 'Small';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={[
        styles.pill,
        small ? styles.pillSmall : styles.pillRegular,
        small && label.length > 2 ? styles.pillWide : null,
        { backgroundColor: on ? theme.accent : theme.surface, borderColor: on ? theme.accent : theme.surfaceMuted },
      ]}
    >
      <AppText size={13} weight="semibold" color={on ? theme.onAccent : theme.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

export function EventToggle({ On, onPress }: { On: 'True' | 'False'; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="switch" accessibilityState={{ checked: On === 'True' }} onPress={onPress}>
      {On === 'True' ? <ToggleOn /> : <ToggleOff />}
    </Pressable>
  );
}

export function EventRadio({ On }: { On: 'True' | 'False' }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const on = On === 'True';
  return <View style={[styles.radio, on ? styles.radioOn : styles.radioOff]} />;
}

export function EventOptionCard({
  title,
  sub,
  Selected = 'Off',
  onPress,
  style,
}: {
  title: string;
  sub: string;
  Selected?: 'On' | 'Off';
  onPress?: () => void;
  style?: ViewStyle;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  const on = Selected === 'On';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={[styles.option, on ? styles.optionOn : styles.optionOff, style]}
    >
      <AppText size={14} weight="semibold" color={theme.text}>
        {title}
      </AppText>
      <AppText size={12} color={theme.textSecondary}>
        {sub}
      </AppText>
    </Pressable>
  );
}

export function EventStepper({
  label,
  hint = 'Including you · 5 a side',
  value,
  onMinus,
  onPlus,
  compact = false,
}: {
  label: string;
  hint?: string;
  value: string;
  onMinus?: () => void;
  onPlus?: () => void;
  compact?: boolean;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  const button = compact ? 32 : 36;
  return (
    <View style={[styles.stepper, compact && styles.stepperBare]}>
      <View style={styles.stepperText}>
        <AppText size={15} weight="semibold" color={theme.text}>
          {label}
        </AppText>
        <AppText size={12} color={theme.textSecondary}>
          {hint}
        </AppText>
      </View>
      <View style={[styles.stepperControl, { gap: compact ? 12 : 14 }]}>
        <Pressable accessibilityLabel="Decrease" onPress={() => { tap('select'); onMinus?.(); }} style={[styles.minus, { width: button, height: button }]}>
          {compact ? (
            <View style={styles.icon14}>
              <View style={styles.icon14Scale}>
                <Minus />
              </View>
            </View>
          ) : (
            <Minus />
          )}
        </Pressable>
        <AppText
          size={compact ? 16 : 18}
          weight="semibold"
          color={theme.text}
          align="center"
          style={{ minWidth: compact ? 20 : 24 }}
        >
          {value}
        </AppText>
        <Pressable accessibilityLabel="Increase" onPress={() => { tap('select'); onPlus?.(); }} style={[styles.plus, { width: button, height: button }]}>
          {compact ? (
            <View style={styles.icon14}>
              <View style={styles.icon14Scale}>
                <Plus />
              </View>
            </View>
          ) : (
            <Plus />
          )}
        </Pressable>
      </View>
    </View>
  );
}

export type EventTypeId = 'Pickup' | 'Versus' | 'Recurring' | 'Tournament';

const types: {
  id: EventTypeId;
  title: string;
  desc: string;
  fee?: string;
  Icon: typeof Users;
}[] = [
  { id: 'Pickup', title: 'Pickup', desc: 'One-off game anyone can join', Icon: Users },
  { id: 'Versus', title: 'Versus', desc: 'Your team vs another team', fee: '$4.99', Icon: Swords },
  { id: 'Recurring', title: 'Recurring', desc: 'Same slot, every week', Icon: Repeat },
  { id: 'Tournament', title: 'Tournament', desc: 'Leagues, brackets, and Swiss', fee: 'From $14.99', Icon: Champion },
];

export function EventTypeGrid({ Selected, onSelect }: { Selected: EventTypeId; onSelect: (id: EventTypeId) => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <View style={styles.typeGrid}>
      {[types.slice(0, 2), types.slice(2)].map((row) => (
        <View key={row[0].id} style={styles.typeRow}>
          {row.map((item) => {
            const on = item.id === Selected;
            const Icon = item.Icon;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => onSelect(item.id)}
                style={[styles.typeCard, on ? styles.optionOn : styles.optionOff]}
              >
                <View style={styles.typeTop}>
                  <View style={[styles.typeIcon, { backgroundColor: on ? blue : theme.name === 'light' ? theme.control : theme.surfaceMuted }]}>
                    <Icon />
                  </View>
                  {item.fee ? (
                    <View style={styles.fee}>
                      <AppText size={11} weight="semibold" color="#97abff">
                        {item.fee}
                      </AppText>
                    </View>
                  ) : null}
                </View>
                <View style={styles.typeText}>
                  <AppText size={15} weight="semibold" color={theme.text}>
                    {item.title}
                  </AppText>
                  <AppText size={12} color={theme.textSecondary} leading={16}>
                    {item.desc}
                  </AppText>
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

export function EventCtaBar({ label, onPress }: { label: string; onPress?: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <View style={styles.cta} pointerEvents="box-none">
      <LinearGradient
        colors={[theme.scrim0, theme.canvas, theme.canvas]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <PressScale label={label} onPress={onPress} style={styles.ctaButton}>
        <AppText size={17} weight="semibold" color={theme.onAccent}>
          {label}
        </AppText>
      </PressScale>
    </View>
  );
}

export function EventNameField({
  label,
  value,
  onChangeText,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <View style={styles.nameBlock}>
      <SectionLabel>{label}</SectionLabel>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.nameInput}
        placeholderTextColor={theme.textTertiary}
      />
    </View>
  );
}

export function EventSegmented({
  options,
  selected,
  onSelect,
}: {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <View style={styles.segmented}>
      {options.map((option) => {
        const on = option === selected;
        return (
          <Pressable key={option} onPress={() => onSelect(option)} style={[styles.segment, on && styles.segmentOn]}>
            <AppText size={13} weight="semibold" color={on ? theme.onAccent : theme.textSoft}>
              {option}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

export function FieldShell({ children, style }: { children: ReactNode; style?: ViewStyle }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return <View style={[styles.field, style]}>{children}</View>;
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  header: { gap: 18 },
  headerRow: { height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: {
    width: 44,
    height: 44,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.control,
    borderWidth: 1,
    borderColor: theme.controlBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: { width: 44, height: 44 },
  progress: { flexDirection: 'row', gap: 6 },
  bar: { flex: 1, height: 4, borderRadius: radius['Radius/radius-full'] },
  title: { gap: 6 },
  upper: { textTransform: 'uppercase' },
  pill: {
    borderWidth: 1,
    borderRadius: radius['Radius/radius-full'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillRegular: { height: 36, paddingHorizontal: 14 },
  pillSmall: { height: 32, minWidth: 36, paddingHorizontal: 8 },
  pillWide: { paddingHorizontal: 12, minWidth: 0 },
  radio: { width: 20, height: 20, borderRadius: 10, backgroundColor: 'transparent' },
  radioOn: { borderWidth: 6, borderColor: blue },
  radioOff: { borderWidth: 2, borderColor: colors['Neutral/slate-600'] },
  option: {
    flex: 1,
    height: 60,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 2,
    justifyContent: 'center',
  },
  optionOn: { backgroundColor: 'rgba(51,92,255,0.12)', borderColor: blue },
  optionOff: { backgroundColor: theme.surface, borderColor: theme.surfaceMuted },
  stepper: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 16,
    paddingLeft: 16,
    paddingRight: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepperBare: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    borderRadius: 0,
    paddingLeft: 0,
    paddingRight: 0,
    paddingVertical: 0,
  },
  stepperText: { flexShrink: 1 },
  stepperControl: { flexDirection: 'row', alignItems: 'center' },
  minus: {
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.name === 'light' ? theme.control : theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plus: {
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon14: { width: 14, height: 14, overflow: 'hidden' },
  icon14Scale: { transform: [{ scale: 14 / 16 }], transformOrigin: 'top left' },
  typeGrid: { gap: 8 },
  typeRow: { flexDirection: 'row', gap: 8 },
  typeCard: {
    flex: 1,
    height: 126,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  typeTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  typeIcon: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  fee: {
    height: 20,
    paddingHorizontal: 7,
    borderRadius: 6,
    backgroundColor: 'rgba(51,92,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeText: { gap: 2 },
  cta: { width: 402, height: 130, paddingTop: 40, paddingHorizontal: 20, paddingBottom: 34 },
  ctaButton: {
    height: 56,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBlock: { gap: 8 },
  nameInput: {
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    paddingHorizontal: 14,
    color: theme.text,
    fontFamily: 'Inter_500Medium',
    fontSize: 15,
  },
  segmented: {
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    padding: 4,
    flexDirection: 'row',
    gap: 2,
  },
  segment: { flex: 1, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  segmentOn: { backgroundColor: theme.accent },
  field: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 12,
  },
});
}
