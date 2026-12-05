import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { EventNameField, EventPill, EventStepper, SectionLabel } from '../../components/events/EventControls';
import { SetupFlow } from '../../components/events/EventShell';
import { rememberDetails, rememberTitle } from '../../api/session';

const levels = ['All levels', 'Casual', 'Competitive'];

export function PickupGameScreen() {
  const [name, setName] = useState('');
  const [players, setPlayers] = useState(10);
  const [level, setLevel] = useState('All levels');

  useEffect(() => {
    rememberDetails({ players, level });
  }, [players, level]);

  return (
    <SetupFlow step="2" total="4" subtitle="A one-off game. Set the headcount and who it is for." sport="Football" type="Pickup">
      <View style={styles.stack}>
        <EventNameField
          label="Event name"
          value={name}
          onChangeText={(value) => {
            setName(value);
            rememberTitle(value);
          }}
        />
        <EventStepper
          label="Players needed"
          value={String(players)}
          onMinus={() => setPlayers((count) => Math.max(2, count - 1))}
          onPlus={() => setPlayers((count) => count + 1)}
        />
        <View style={styles.level}>
          <SectionLabel>Level</SectionLabel>
          <View style={styles.pills}>
            {levels.map((item) => (
              <EventPill key={item} label={item} Selected={item === level ? 'On' : 'Off'} onPress={() => setLevel(item)} />
            ))}
          </View>
        </View>
      </View>
    </SetupFlow>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 22 },
  level: { gap: 8 },
  pills: { flexDirection: 'row', gap: 8 },
});
