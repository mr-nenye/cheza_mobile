import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme, type ChezaTheme } from '../src/theme';
import { router } from 'expo-router';
import { AppText } from '../src/components/AppText';
import { frame } from '../src/tokens';

const frames = [
  ['01 Splash', '/'],
  ['02 Welcome', '/welcome'],
  ['03 Log in', '/login'],
  ['04 Sign up', '/sign-up'],
  ['05 Verify email', '/verify'],
  ['06 Reset password', '/reset'],
  ['06 Reset password · Link sent', '/reset-sent'],
  ['Create new password', '/new-password'],
  ['07 Profile', '/profile'],
  ['01 Map', '/map'],
  ['02 Map · Zoomed (labels)', '/map/zoomed'],
  ['03 Place preview', '/map/preview'],
  ['01 Map · Light', '/map/light'],
  ['02 Map · Zoomed (labels) · Light', '/map/zoomed-light'],
  ['03 Place preview · Light', '/map/preview-light'],
  ['08 Identity', '/clubs/identity'],
  ['08 Identity · Filled', '/clubs/identity-filled'],
  ['08 Sports', '/clubs/sports'],
  ['08 Sports · Basketball', '/clubs/sports-basketball'],
  ['08 Sports · Basketball added', '/clubs/sports-basketball-added'],
  ['08 Home turf', '/clubs/home-turf'],
  ['08 Invite members', '/clubs/invite'],
  ['08 Invite members · 2 invited', '/clubs/invite-two'],
  ['09 Pick a sport', '/events/pick-sport'],
  ['10 Pickup game', '/events/pickup'],
  ['11 Versus setup', '/events/versus'],
  ['12 Versus payment', '/events/versus-payment'],
  ['13 Recurring', '/events/recurring'],
  ['14 Tournament knockout', '/events/tournament-knockout'],
  ['15 Tournament league', '/events/tournament-league'],
  ['16 Tournament double elim', '/events/tournament-double-elim'],
  ['17 Tournament Swiss', '/events/tournament-swiss'],
  ['18 When and where', '/events/when-where'],
  ['19 Invite teams', '/events/invite'],
  ['20 Review', '/events/review'],
  ['21 Tournament payment', '/events/tournament-payment'],
  ['22 Published', '/events/published'],
  ['23 Discover', '/discover'],
  ['23 Discover · Empty', '/discover/empty'],
  ['24 Discover · Basketball, Saturday', '/discover/basketball'],
  ['25 Search', '/discover/search'],
  ['26 Search · Results', '/discover/results'],
  ['27 Search · Filters', '/discover/filters'],
  ['28 Event', '/discover/event'],
  ['29 Event · Joined', '/discover/event-joined'],
  ['30 Competition · Overview', '/discover/competition'],
  ['31 Competition · Table', '/discover/competition-table'],
  ['32 Competition · Focused', '/discover/competition-focused'],
  ['33 Competition · Stats', '/discover/competition-stats'],
  ['34 Competition · Bracket live', '/discover/bracket-live'],
  ['35 Competition · Bracket seeded', '/discover/bracket-seeded'],
  ['36 Competition · Bracket finished', '/discover/bracket-finished'],
  ['37 Competition · Knockout fixtures', '/discover/knockout'],
  ['38 Match · Form', '/discover/match'],
  ['39 Match · Lineup', '/discover/lineup'],
  ['40 Match · Info', '/discover/match-info'],
  ['41 Match · Live timeline', '/discover/live'],
  ['42 Team', '/discover/team'],
  ['43 Person', '/discover/person'],
] as const;

export default function ReviewRoute() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      {frames.map(([name, href]) => (
        <Pressable key={name} style={styles.row} onPress={() => router.push(href)}>
          <AppText size={16} weight="semibold" color={theme.text}>
            {name}
          </AppText>
        </Pressable>
      ))}
      <View style={{ height: frame.height }} />
    </ScrollView>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.canvas, width: frame.width },
  content: { padding: 24, gap: 12 },
  row: {
    height: 48,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
});
}
