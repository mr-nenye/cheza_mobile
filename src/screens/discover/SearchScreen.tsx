import { ReactNode, useEffect, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Image, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Back from '../../../assets/figma/icon-back.svg';
import Island from '../../../assets/figma/empty-island.svg';
import SearchIcon from '../../../assets/figma/icon-search-field.svg';
import { AppText } from '../../components/AppText';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';
import { api } from '../../api/client';
import { sportArt } from './sports';
import { Arrive, Settle } from '../../components/motion';


const chips = ['Today', 'This weekend', 'Under 1 mi', 'Spots open', 'Free'];

const browse = [
  { label: 'Football', meta: '', icon: sportArt.football, tint: 'rgba(31,193,107,0.16)' },
  { label: 'Basketball', meta: '', icon: sportArt.basketball, tint: 'rgba(250,115,25,0.16)', href: '/discover/basketball' },
  { label: 'Chess', meta: '', icon: sportArt.chess, tint: 'rgba(125,82,244,0.16)' },
  { label: 'Pool', meta: '', icon: sportArt.pool, tint: `rgba(34,211,187,0.16)` },
  { label: 'Boxing', meta: '', icon: sportArt.boxing, tint: 'rgba(246,181,30,0.16)' },
  { label: 'Bowling', meta: '', icon: sportArt.bowling, tint: 'rgba(71,194,255,0.16)' },
  { label: 'Archery', meta: '', icon: sportArt.archery, tint: 'rgba(51,92,255,0.16)' },
  { label: 'NFL', meta: '', icon: sportArt.nfl, tint: 'rgba(251,55,72,0.16)' },
] as const;

export function SearchScreen({
  selected = [],
}: {
  selected?: string[];
}) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [query, setQuery] = useState('');
  const [hits, setHits] = useState<{ id: string; label: string; href: string }[]>([]);
  const [settled, setSettled] = useState('');

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setHits([]);
      return;
    }
    let cancelled = false;
    api<{
      events: { id: string; title: string }[];
      spots: { id: string; name: string }[];
      teams: { id: string; name: string }[];
      people: { id: string; name: string }[];
      competitions: { id: string; name: string }[];
    }>(`/search?q=${encodeURIComponent(q)}`)
      .then((body) => {
        if (cancelled) return;
        setSettled(q);
        setHits([
          ...body.events.map((item) => ({ id: item.id, label: item.title, href: `/discover/event?id=${item.id}` })),
          ...body.spots.map((item) => ({ id: item.id, label: item.name, href: `/place/${item.id}` })),
          ...body.teams.map((item) => ({ id: item.id, label: item.name, href: `/discover/team?id=${item.id}` })),
          ...body.people.map((item) => ({ id: item.id, label: item.name, href: `/discover/person?id=${item.id}` })),
          ...body.competitions.map((item) => ({ id: item.id, label: item.name, href: `/discover/competition?id=${item.id}` })),
        ]);
      })
      .catch(() => {
        if (!cancelled) {
          setSettled(q);
          setHits([]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.bar}>
          <Pressable style={styles.back} onPress={() => router.back()} accessibilityLabel="Back">
            <Back />
          </Pressable>
          <View style={styles.field}>
            <SearchIcon />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Sports, venues, teams, people"
              placeholderTextColor={theme.textTertiary}
              style={styles.placeholder}
            />
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {chips.map((chip) => {
            const on = selected.includes(chip);
            return (
              <Pressable
                key={chip}
                onPress={() => {
                  if (chip === 'This weekend') router.push('/discover/filters');
                  else setQuery(chip);
                }}
                style={[styles.chip, on ? styles.chipOn : styles.chipOff]}
              >
                <AppText size={13} weight="semibold" color={on ? theme.onAccent : theme.text}>
                  {chip}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
        <View style={styles.body}>
          {query.trim().length >= 2 && settled === query.trim() && hits.length === 0 ? (
            <View style={styles.empty}>
              <Settle>
                <Island />
              </Settle>
              <AppText size={24} weight="semibold" leading={32} color={theme.text} align="center">
                It’s cold here
              </AppText>
              <AppText size={16} leading={24} color={theme.textSecondary} align="center">
                Nothing matches that search yet
              </AppText>
            </View>
          ) : null}
          {hits.map((hit, index) => (
            <Arrive key={`${hit.href}-${hit.id}`} index={index}>
              <Pressable onPress={() => router.push(hit.href as never)} style={styles.cell}>
                <AppText size={15} weight="semibold" color={theme.text}>
                  {hit.label}
                </AppText>
              </Pressable>
            </Arrive>
          ))}
          <Section label="Browse">
            <View style={styles.grid}>
              {browse.map((item) => (
                <Pressable
                  key={item.label}
                  style={styles.cell}
                  onPress={'href' in item ? () => router.push(item.href) : undefined}
                >
                  <View style={[styles.tile, { backgroundColor: item.tint }]}>
                    <Image source={item.icon} style={styles.art} />
                  </View>
                  <View style={styles.flex}>
                    <AppText size={14} weight="semibold" color={theme.text}>
                      {item.label}
                    </AppText>
                    {item.meta ? (
                      <AppText size={12} color={theme.textTertiary}>
                        {item.meta}
                      </AppText>
                    ) : null}
                  </View>
                </Pressable>
              ))}
            </View>
          </Section>
        </View>
      </ScrollView>
    </PhoneScreen>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.section}>
      <AppText size={12} weight="medium" color={theme.textSecondary} tracking={0.48}>
        {label.toUpperCase()}
      </AppText>
      {children}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingHorizontal: 20, paddingBottom: 40, gap: 16 },
  empty: { alignItems: 'center', gap: 12, paddingTop: 36 },
  bar: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  back: {
    width: 44,
    height: 44,
    borderRadius: 9999,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: colors['Blue/blue-500'],
    boxShadow: '0px 0px 0px 4px rgba(51,92,255,0.16)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
  },
  placeholder: { flex: 1 },
  chips: { gap: 8 },
  chip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: theme.accent, borderColor: theme.accent },
  chipOff: { backgroundColor: theme.surface, borderColor: theme.surfaceMuted },
  body: { paddingTop: 8, gap: 26 },
  section: { gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cell: {
    width: 177,
    height: 68,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    backgroundColor: theme.surface,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tile: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  art: { width: 24, height: 24 },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
});
}
