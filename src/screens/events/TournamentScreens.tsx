import { useState } from 'react';
import { useTheme } from '../../theme';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../../components/AppText';
import {
  EventNameField,
  EventOptionCard,
  EventPill,
  EventStepper,
  EventToggle,
  SectionLabel,
} from '../../components/events/EventControls';
import { SetupFlow } from '../../components/events/EventShell';
import { blockBlue, blockGreen, blockPurple, SetupSport, StructurePreview } from '../../components/events/EventPieces';
import { currentDraft, rememberTitle } from '../../api/session';

export type FormatId = 'League' | 'Knockout' | 'Double elim' | 'Swiss';

const formatRoutes: Record<FormatId, '/events/tournament-league' | '/events/tournament-knockout' | '/events/tournament-double-elim' | '/events/tournament-swiss'> = {
  League: '/events/tournament-league',
  Knockout: '/events/tournament-knockout',
  'Double elim': '/events/tournament-double-elim',
  Swiss: '/events/tournament-swiss',
};

const formats: { id: FormatId; sub: string }[] = [
  { id: 'League', sub: 'Round robin' },
  { id: 'Knockout', sub: 'Single elim' },
  { id: 'Double elim', sub: 'Losers bracket' },
  { id: 'Swiss', sub: 'Ladder pairing' },
];

const counts = ['4', '8', '12', '16', '32'];

const setup: Record<FormatId, { sport: SetupSport; entrants: 'Teams' | 'Players' }> = {
  Knockout: { sport: 'Football', entrants: 'Teams' },
  League: { sport: 'Basketball', entrants: 'Teams' },
  'Double elim': { sport: 'Pool', entrants: 'Players' },
  Swiss: { sport: 'Chess', entrants: 'Players' },
};

function TournamentSetup({ format }: { format: FormatId }) {
const theme = useTheme();
    const [name, setName] = useState(currentDraft().title);
  const [count, setCount] = useState('16');
  const [third, setThird] = useState(true);
  const [meet, setMeet] = useState('Once');
  const [rounds, setRounds] = useState(4);
  const meta = setup[format];

  return (
    <SetupFlow
      step="2"
      total="5"
      subtitle="Pick a format. The structure updates as you change it."
      sport={meta.sport}
      type="Tournament"
    >
      <View style={styles.stack}>
        <EventNameField
          label="Tournament name"
          value={name}
          onChangeText={(value) => {
            setName(value);
            rememberTitle(value);
          }}
        />
        <View style={styles.rest}>
        <View style={styles.format}>
          <SectionLabel>Format</SectionLabel>
          <View style={styles.grid}>
            {[formats.slice(0, 2), formats.slice(2)].map((row) => (
              <View key={row[0].id} style={styles.gridRow}>
                {row.map((item) => (
                  <EventOptionCard
                    key={item.id}
                    title={item.id}
                    sub={item.sub}
                    Selected={item.id === format ? 'On' : 'Off'}
                    onPress={() => {
                      if (item.id !== format) router.replace(formatRoutes[item.id]);
                    }}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>
        <View style={styles.settings}>
          <View style={styles.settingRow}>
            <AppText size={15} weight="semibold" color={theme.text}>
              {meta.entrants}
            </AppText>
            <View style={styles.countPills}>
              {counts.map((item) => (
                <EventPill
                  key={item}
                  label={item}
                  Size="Small"
                  Selected={item === count ? 'On' : 'Off'}
                  onPress={() => setCount(item)}
                />
              ))}
            </View>
          </View>
          {format === 'Knockout' ? (
            <View style={styles.settingRow}>
              <View>
                <AppText size={14} weight="semibold" color={theme.text}>
                  Third-place play-off
                </AppText>
                <AppText size={12} color={theme.textSecondary}>
                  Adds one fixture
                </AppText>
              </View>
              <EventToggle On={third ? 'True' : 'False'} onPress={() => setThird((value) => !value)} />
            </View>
          ) : null}
          {format === 'League' ? (
            <View style={styles.settingRow}>
              <AppText size={15} weight="semibold" color={theme.text}>
                Each pair meets
              </AppText>
              <View style={styles.meet}>
                {['Once', 'Home & away'].map((item) => (
                  <EventPill
                    key={item}
                    label={item}
                    Size="Small"
                    Selected={item === meet ? 'On' : 'Off'}
                    onPress={() => setMeet(item)}
                  />
                ))}
              </View>
            </View>
          ) : null}
          {format === 'Swiss' ? (
            <EventStepper
              compact
              label="Rounds"
              hint="Suggested 4 for 16 players"
              value={String(rounds)}
              onMinus={() => setRounds((value) => Math.max(1, value - 1))}
              onPlus={() => setRounds((value) => value + 1)}
            />
          ) : null}
        </View>
        {format === 'Knockout' ? (
          <StructurePreview
            fixtures="16 fixtures"
            title="Knockout · Single elim"
            body="Lose once and you are out. The final decides it."
            stages={[
              { label: 'Last 16', count: 8, color: blockBlue, flex: 8 },
              { label: 'Quarters', count: 4, color: blockBlue, flex: 4 },
              { label: 'Semis', count: 2, color: blockBlue, flex: 2 },
              { label: 'Final', count: 1, color: blockGreen, flex: 1 },
            ]}
          />
        ) : null}
        {format === 'League' ? (
          <StructurePreview
            fixtures="120 fixtures"
            title="League · Round robin"
            body="Everyone plays everyone. Most points tops the table."
            arrows={false}
            stages={[{ label: '15 matchdays', count: 12, color: blockBlue, flex: 1 }]}
          />
        ) : null}
        {format === 'Double elim' ? (
          <StructurePreview
            fixtures="30–31 fixtures"
            title="Double elim · Losers bracket"
            body="Two losses to go out. A second bracket gives everyone another shot."
            stages={[
              { label: 'Winners', count: 8, color: blockBlue, flex: 4 },
              { label: 'Losers', count: 8, color: blockPurple, flex: 4 },
              { label: 'Final', count: 1, color: blockGreen, flex: 1 },
            ]}
          />
        ) : null}
        {format === 'Swiss' ? (
          <StructurePreview
            fixtures="32 fixtures"
            title="Swiss · Ladder pairing"
            body="Each round pairs entrants on the same score. Nobody is knocked out."
            arrows={false}
            stages={['R1', 'R2', 'R3', 'R4'].map((label) => ({ label, count: 3, color: blockBlue, flex: 1 }))}
          />
        ) : null}
        </View>
      </View>
    </SetupFlow>
  );
}

export function TournamentKnockoutScreen() {
  return <TournamentSetup format="Knockout" />;
}

export function TournamentLeagueScreen() {
  return <TournamentSetup format="League" />;
}

export function TournamentDoubleElimScreen() {
  return <TournamentSetup format="Double elim" />;
}

export function TournamentSwissScreen() {
  return <TournamentSetup format="Swiss" />;
}

const styles = StyleSheet.create({
  stack: { gap: 22 },
  rest: { gap: 18 },
  format: { gap: 8 },
  grid: { gap: 8 },
  gridRow: { flexDirection: 'row', gap: 8 },
  settings: { gap: 0 },
  settingRow: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  countPills: { flexDirection: 'row', gap: 6 },
  meet: { flexDirection: 'row', gap: 6 },
});
