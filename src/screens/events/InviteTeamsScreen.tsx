import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Image, ImageSourcePropType, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Search from '../../../assets/figma/event-search-18.svg';
import Remove from '../../../assets/figma/event-icon-remove.svg';
import Check from '../../../assets/figma/event-icon-check.svg';
import Link from '../../../assets/figma/event-icon-link.svg';
import { AppText } from '../../components/AppText';
import { SectionLabel } from '../../components/events/EventControls';
import { EventFlow } from '../../components/events/EventShell';
import { colors, radius } from '../../tokens';
import { runRequest } from '../../api/client';
import { currentDraft, saveEventInvites } from '../../api/session';

const gowanus = require('../../../assets/figma/avatar-invite-gowanus.png');
const les = require('../../../assets/figma/avatar-invite-les.png');
const bowery = require('../../../assets/figma/avatar-invite-bowery.png');
const east = require('../../../assets/figma/avatar-invite-east.png');
const astoria = require('../../../assets/figma/avatar-invite-astoria.png');
const redhook = require('../../../assets/figma/avatar-invite-redhook.png');
const sunset = require('../../../assets/figma/avatar-invite-sunset.png');
const harlem = require('../../../assets/figma/avatar-invite-harlem.png');

type Team = { id: string; name: string; sub: string; short: string; image: ImageSourcePropType; invited: boolean };

const seed: Team[] = [];

const tabs = ['All', 'Following', 'Played before'];

export function InviteTeamsScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [teams, setTeams] = useState(seed);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');
  const [message, setMessage] = useState('');
  const invited = teams.filter((team) => team.invited);
  const visible = teams.filter((team) => team.name.toLowerCase().includes(query.trim().toLowerCase()));

  function toggle(id: string) {
    setTeams((current) => current.map((team) => (team.id === id ? { ...team, invited: !team.invited } : team)));
  }

  return (
    <EventFlow
      step="4"
      total="5"
      kicker="Step 4 of 5"
      title="Invite teams"
      subtitle={currentDraft().title ? `Pick who you want in ${currentDraft().title}. Invites go out when you publish.` : 'Pick who you want to invite. Invites go out when you publish.'}
      cta={`Review with ${invited.length} invites`}
      onContinue={() => {
        void runRequest(() => saveEventInvites(invited.map((team) => team.name))).then((ok) => {
          if (ok) router.push('/events/review');
        });
      }}
    >
      <View style={styles.summary}>
        <View style={styles.summaryHead}>
          <AppText size={15} weight="semibold" color={theme.text}>
            {invited.length} teams invited
          </AppText>
          <AppText size={12} color={theme.textSecondary}>
            {invited.length} of 16 spots
          </AppText>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: Math.min(328, (invited.length / 16) * 328) }]} />
        </View>
        <AppText size={12} color={theme.textSecondary} leading={16}>
          {`The other ${Math.max(0, 16 - invited.length)} spots stay open for public sign-ups.`}
        </AppText>
        <View style={styles.chips}>
          {invited.map((team) => (
            <View key={team.id} style={styles.chip}>
              <View>
                <Image source={team.image} style={styles.chipPhoto} />
                <Pressable onPress={() => toggle(team.id)} style={styles.remove}>
                  <Remove />
                </Pressable>
              </View>
              <AppText size={11} color={theme.textSoft} numberOfLines={1}>
                {team.short}
              </AppText>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.picker}>
        <View style={styles.search}>
          <Search />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search teams"
            placeholderTextColor={theme.textTertiary}
            style={styles.searchInput}
          />
        </View>
        <View style={styles.tabs}>
          {tabs.map((item) => {
            const on = item === tab;
            return (
              <Pressable key={item} onPress={() => setTab(item)} style={[styles.tab, on && styles.tabOn]}>
                <AppText size={13} weight="semibold" color={on ? theme.onAccent : theme.textSoft}>
                  {item}
                </AppText>
              </Pressable>
            );
          })}
        </View>
        <View style={styles.list}>
          {visible.map((team) => (
            <Pressable key={team.id} onPress={() => toggle(team.id)} style={styles.row}>
              <Image source={team.image} style={styles.rowPhoto} />
              <View style={styles.rowCopy}>
                <AppText size={14} weight="semibold" color={theme.text}>
                  {team.name}
                </AppText>
                <AppText size={12} color={theme.textSecondary}>
                  {team.sub}
                </AppText>
              </View>
              <View style={[styles.box, team.invited && styles.boxOn]}>
                {team.invited ? <Check /> : null}
              </View>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={styles.message}>
        <SectionLabel>Message with invite</SectionLabel>
        <TextInput
          value={message}
          onChangeText={setMessage}
          multiline
          style={styles.area}
        />
      </View>
      <View style={styles.link}>
        <View style={styles.linkIcon}>
          <Link />
        </View>
        <View style={styles.linkCopy}>
          <AppText size={14} weight="semibold" color={theme.text}>
            Share an invite link
          </AppText>
          <AppText size={12} color={theme.textSecondary}>
            Anyone with the link can request a spot
          </AppText>
        </View>
        <Pressable style={styles.copy}>
          <AppText size={13} weight="semibold" color={theme.text}>
            Copy
          </AppText>
        </Pressable>
      </View>
    </EventFlow>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  summary: {
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.surfaceMuted,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
    gap: 12,
    overflow: 'hidden',
  },
  summaryHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  track: { height: 6, borderRadius: radius['Radius/radius-full'], backgroundColor: theme.border },
  fill: { height: 6, borderRadius: radius['Radius/radius-full'], backgroundColor: colors['Blue/blue-500'] },
  chips: { flexDirection: 'row', gap: 12, marginHorizontal: -16, paddingHorizontal: 16, paddingTop: 2 },
  chip: { width: 56, alignItems: 'center', gap: 6 },
  chipPhoto: { width: 44, height: 44, borderRadius: 12 },
  remove: {
    position: 'absolute',
    left: 26,
    top: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors['Neutral/slate-600'],
    borderWidth: 2,
    borderColor: theme.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  picker: { gap: 10 },
  search: {
    height: 46,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: { flex: 1, padding: 0, color: theme.text, fontFamily: 'Inter_500Medium', fontSize: 15 },
  tabs: {
    height: 42,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 4,
    flexDirection: 'row',
    gap: 2,
  },
  tab: { flex: 1, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  tabOn: { backgroundColor: theme.accent },
  list: { paddingTop: 5 },
  row: { height: 60, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowPhoto: { width: 40, height: 40, borderRadius: 12 },
  rowCopy: { flex: 1 },
  box: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors['Neutral/slate-600'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxOn: { backgroundColor: colors['Blue/blue-500'], borderColor: colors['Blue/blue-500'] },
  message: { gap: 10 },
  area: {
    height: 86,
    borderRadius: 12,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: theme.text,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    textAlignVertical: 'top',
  },
  link: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: theme.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkCopy: { flex: 1 },
  copy: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
