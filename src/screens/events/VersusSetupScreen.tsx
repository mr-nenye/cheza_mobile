import { useEffect, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../../components/AppText';
import { EventPill, EventSegmented, SectionLabel } from '../../components/events/EventControls';
import { SetupFlow } from '../../components/events/EventShell';
import { rememberDetails, useCheza } from '../../api/session';
import { radius } from '../../tokens';

const formats = ['5-a-side', '7-a-side', '11-a-side'];

export function VersusSetupScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const account = useCheza();
  const clubs = account.clubs;
  const [mode, setMode] = useState('Open challenge');
  const [format, setFormat] = useState('5-a-side');
  const [teamId, setTeamId] = useState<string | null>(clubs[0]?.id ?? null);
  const [opponentId, setOpponentId] = useState<string | null>(null);

  useEffect(() => {
    const opponent = clubs.find((club) => club.id === opponentId);
    rememberDetails({
      side: format,
      teamId,
      opponent: mode === 'Open challenge' ? 'Open challenge' : opponent?.name,
    });
  }, [clubs, format, mode, opponentId, teamId]);

  return (
    <SetupFlow step="2" total="4" subtitle="Book a match against another team." sport="Football" type="Versus">
      <View style={styles.stack}>
        <View style={styles.block}>
          <SectionLabel>Your team</SectionLabel>
          {clubs.length === 0 ? (
            <EmptyTeams body="You have not created a team yet. The match still publishes under your name." />
          ) : (
            clubs.map((club) => (
              <Choice key={club.id} label={club.name} on={club.id === teamId} onPress={() => setTeamId(club.id)} />
            ))
          )}
          <Pressable onPress={() => router.push('/clubs/identity')} style={styles.create}>
            <AppText size={14} weight="semibold" color={theme.link}>
              Create a team
            </AppText>
          </Pressable>
        </View>
        <View style={styles.block}>
          <SectionLabel>Opponent</SectionLabel>
          <EventSegmented options={['Pick a team', 'Open challenge']} selected={mode} onSelect={setMode} />
          {mode === 'Open challenge' ? (
            <AppText size={14} leading={20} color={theme.textSecondary}>
              Anyone can accept this match.
            </AppText>
          ) : clubs.length === 0 ? (
            <EmptyTeams body="No other teams are on Cheza yet." />
          ) : (
            clubs.map((club) => (
              <Choice key={`opp-${club.id}`} label={club.name} on={club.id === opponentId} onPress={() => setOpponentId(club.id)} />
            ))
          )}
        </View>
        <View style={styles.block}>
          <SectionLabel>Match format</SectionLabel>
          <View style={styles.pills}>
            {formats.map((item) => (
              <EventPill key={item} label={item} Selected={item === format ? 'On' : 'Off'} onPress={() => setFormat(item)} />
            ))}
          </View>
        </View>
      </View>
    </SetupFlow>
  );
}

function EmptyTeams({ body }: { body: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.empty}>
      <AppText size={14} leading={20} color={theme.textSecondary}>
        {body}
      </AppText>
    </View>
  );
}

function Choice({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
  
  return (
    <Pressable onPress={onPress} style={[styles.choice, on && styles.choiceOn]}>
      <AppText size={15} weight="semibold" color={on ? theme.onAccent : theme.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  stack: { gap: 22 },
  block: { gap: 8 },
  pills: { flexDirection: 'row', gap: 8 },
  empty: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
    padding: 14,
  },
  create: { alignSelf: 'flex-start', paddingVertical: 4 },
  choice: {
    height: 48,
    borderRadius: radius['Radius/radius-14'],
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.surface,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  choiceOn: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
});
}
