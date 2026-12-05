import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import Share from '../../../assets/figma/icon-share.svg';
import More from '../../../assets/figma/icon-more.svg';
import Calendar from '../../../assets/figma/icon-calendar.svg';
import Pin from '../../../assets/figma/icon-pin-20.svg';
import Check from '../../../assets/figma/icon-check-18.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';
import { sportArt } from './sports';
import { runRequest } from '../../api/client';
import { joinFeatured, leaveFeatured, useCheza } from '../../api/session';


type Variant = 'pickup' | 'joined';

export function EventScreen({ variant = 'pickup' }: { variant?: Variant }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const joined = variant === 'joined';
  const [leaving, setLeaving] = useState(false);
  const event = useCheza().featured;
  const sport = event?.sport ?? '';
  const title = event?.title ?? '';
  const when = event?.details.when ?? '';
  const place = event?.place ?? '';
  const filled = event?.details.filled ?? event?.players ?? 0;
  const capacity = event?.details.capacity ?? 0;
  const left = Math.max(capacity - filled, 0);
  const going = filled === 0 ? 'No one is going yet' : `${filled} going`;
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, joined && styles.heroJoined]}>
          <View style={styles.tools}>
            <Pressable style={styles.glass} onPress={() => router.back()} accessibilityLabel="Back">
              <Back width={20} height={20} />
            </Pressable>
            <View style={styles.toolGap}>
              <View style={styles.glass}>
                <Share width={18} height={18} />
              </View>
              <View style={styles.glass}>
                <More width={18} height={18} />
              </View>
            </View>
          </View>
          <View style={styles.kind}>
            {sportArt[sport.toLowerCase() as keyof typeof sportArt] ? (
              <View style={styles.badge}>
                <Image source={sportArt[sport.toLowerCase() as keyof typeof sportArt]} style={styles.badgeArt} />
              </View>
            ) : null}
            <AppText size={13} weight="semibold" color={colors['Orange/orange-500']}>
              {sport}
            </AppText>
            <AppText size={13} color={theme.textSoft}>
              {event?.format ? `· ${event.format}` : ''}
            </AppText>
          </View>
          <AppText size={30} weight="semibold" leading={36} tracking={-0.6} color={theme.text}>
            {title}
          </AppText>
          <View style={styles.details}>
            <View style={styles.detail}>
              <Calendar width={20} height={20} />
              <View style={styles.flex}>
                <AppText size={14} weight="semibold" color={theme.text}>
                  {when}
                </AppText>
              </View>
            </View>
            <View style={[styles.detail, styles.detailLine]}>
              <Pin width={20} height={20} />
              <View style={styles.flex}>
                <AppText size={14} weight="semibold" color={theme.text}>
                  {place}
                </AppText>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.body}>
          <View style={styles.goingHead}>
            <AppText size={17} weight="semibold" color={theme.text}>
              Who's going
            </AppText>
            <AppText size={13} weight="semibold" color={colors['Orange/orange-500']}>
              {capacity === 0 ? 'Open' : `${filled} of ${capacity}${left === 0 ? ' · Full' : ` · ${left} ${left === 1 ? 'spot' : 'spots'} left`}`}
            </AppText>
          </View>
          <View style={styles.bars}>
            {Array.from({ length: 10 }, (_, i) => (
              <View
                key={i}
                style={[
                  styles.bar,
                  i < filled
                    ? { backgroundColor: joined ? colors['Green/green-500'] : colors['Orange/orange-500'], borderColor: joined ? colors['Green/green-500'] : colors['Orange/orange-500'] }
                    : { backgroundColor: 'transparent', borderColor: colors['Product/avatar-6'] },
                ]}
              />
            ))}
          </View>
          <View style={styles.people}>
            <View style={styles.faces} />
            <AppText size={13} leading={18} color={theme.textSoft} style={styles.flex}>
              {going}
            </AppText>
          </View>
          <AppText size={17} weight="semibold" color={theme.text}>
            About
          </AppText>
          <View style={styles.facts}>
            <Fact label="Format" value={event?.format ?? ''} />
          </View>
          <View style={styles.map}>
            <View style={[styles.pin, { backgroundColor: colors['Orange/orange-500'] }]} />
            <View style={styles.mapLabel}>
              <AppText size={12} weight="semibold" color={theme.text}>
                {place}
              </AppText>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.dock}>
        <View style={styles.price}>
          <AppText size={18} weight="semibold" leading={24} color={theme.text}>
            Free
          </AppText>
          <AppText size={12} color={theme.textSecondary}>
            No charge to play
          </AppText>
        </View>
        {joined ? (
          <Pressable
            style={[styles.in, leaving && styles.leaving]}
            onPress={() => {
              if (!leaving) {
                setLeaving(true);
                return;
              }
              void runRequest(() => leaveFeatured()).then((ok) => {
                if (ok) router.back();
              });
            }}
          >
            {leaving ? null : <Check width={18} height={18} />}
            <AppText size={15} weight="semibold" color={theme.text}>
              {leaving ? 'Leave event' : 'Leave'}
            </AppText>
          </Pressable>
        ) : (
          <Pressable
            style={styles.join}
            onPress={() => {
              void runRequest(() => joinFeatured()).then((ok) => {
                if (ok) router.push('/discover/event-joined');
              });
            }}
          >
            <AppText size={15} weight="semibold" color={theme.onAccent}>
              Join
            </AppText>
          </Pressable>
        )}
      </View>
    </PhoneScreen>
  );
}

function Fact({ label, value, line }: { label: string; value: string; line?: boolean }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  return (
    <View style={[styles.fact, line && styles.factLine]}>
      <AppText size={13} color={theme.textSecondary}>
        {label}
      </AppText>
      <AppText size={13} weight="medium" color={theme.text}>
        {value}
      </AppText>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 130 },
  hero: { paddingTop: 62, paddingBottom: 22, paddingHorizontal: 20, gap: 20 },
  heroJoined: { backgroundColor: 'rgba(31,193,107,0.16)' },
  tools: { flexDirection: 'row', justifyContent: 'space-between' },
  toolGap: { flexDirection: 'row', gap: 8 },
  glass: {
    width: 44,
    height: 44,
    borderRadius: 9999,
    backgroundColor: 'rgba(14,16,23,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kind: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    backgroundColor: 'rgba(24,27,37,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeArt: { width: 24, height: 24 },
  host: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hostAvatar: { width: 24, height: 24, borderRadius: 9999, alignItems: 'center', justifyContent: 'center' },
  details: { backgroundColor: 'rgba(14,16,23,0.4)', borderRadius: 16, paddingHorizontal: 14 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  detailLine: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.08)' },
  flex: { flex: 1 },
  body: { paddingHorizontal: 20, paddingVertical: 22, gap: 12 },
  goingHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bars: { flexDirection: 'row', gap: 4 },
  bar: { flex: 1, height: 8, borderRadius: 9999, borderWidth: 1 },
  people: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  faces: { flexDirection: 'row', paddingRight: 8 },
  face: {
    width: 36,
    height: 36,
    borderRadius: 9999,
    borderWidth: 2,
    borderColor: theme.canvas,
    marginRight: -8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  facts: { backgroundColor: theme.surface, borderWidth: 1, borderColor: theme.surfaceMuted, borderRadius: 16, paddingHorizontal: 14, marginTop: 12 },
  fact: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 13 },
  factLine: { borderTopWidth: 1, borderTopColor: theme.surfaceMuted },
  map: { height: 152, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: theme.surfaceMuted, backgroundColor: theme.surface, marginTop: 12 },
  pin: {
    position: 'absolute',
    left: 171,
    top: 58,
    width: 18,
    height: 18,
    borderRadius: 9999,
    borderWidth: 3,
    borderColor: theme.paper,
  },
  mapLabel: {
    position: 'absolute',
    left: 10,
    top: 114,
    height: 26,
    borderRadius: 8,
    backgroundColor: 'rgba(14,16,23,0.8)',
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  dock: {
    position: 'absolute',
    left: 0,
    top: 773,
    width: 402,
    backgroundColor: theme.canvas,
    borderTopWidth: 1,
    borderTopColor: theme.surfaceMuted,
    paddingTop: 14,
    paddingBottom: 34,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  price: { flex: 1 },
  join: {
    height: 52,
    paddingHorizontal: 28,
    borderRadius: 9999,
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  in: {
    height: 52,
    paddingHorizontal: 22,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors['Product/avatar-6'],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  leaving: {
    paddingHorizontal: 28,
    backgroundColor: colors['Red/red-500'],
    borderColor: colors['Red/red-500'],
  },
});
}
