import { useState } from 'react';
import { useTheme } from '../../theme';
import { ImageSourcePropType, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../../components/AppText';
import { ClubCtaBar } from '../../components/ClubCtaBar';
import { ClubPeopleSearch } from '../../components/ClubPeopleSearch';
import { ClubPersonRow } from '../../components/ClubPersonRow';
import { ClubStepHeader } from '../../components/ClubStepHeader';
import { PhoneScreen } from '../../components/PhoneScreen';
import { runRequest } from '../../api/client';
import { sendClubInvites } from '../../api/session';

const people: { id: string; name: string; handle: string; avatar: ImageSourcePropType }[] = [
  { id: 'leo', name: 'Leo Park', handle: '@leopark', avatar: require('../../../assets/figma/avatar-leo.png') },
  { id: 'nia', name: 'Nia Brooks', handle: '@niab', avatar: require('../../../assets/figma/avatar-nia.png') },
  { id: 'omar', name: 'Omar Haddad', handle: '@omarh', avatar: require('../../../assets/figma/avatar-omar.png') },
  { id: 'ava', name: 'Ava Chen', handle: '@avachen', avatar: require('../../../assets/figma/avatar-ava.png') },
  { id: 'jordan', name: 'Jordan Lee', handle: '@jlee', avatar: require('../../../assets/figma/avatar-jordan.png') },
  { id: 'sam', name: 'Sam Ortiz', handle: '@samo', avatar: require('../../../assets/figma/avatar-sam.png') },
];

type Props = {
  initialInvited?: string[];
};

function inviteCount(count: number) {
  return count === 1 ? '1 invited' : `${count} invited`;
}

function sendLabel(count: number) {
  return count === 1 ? 'Create & send 1 invite' : `Create & send ${count} invites`;
}

export function InviteScreen({ initialInvited = ['leo'] }: Props) {
const theme = useTheme();
    const [query, setQuery] = useState('');
  const [invited, setInvited] = useState(initialInvited);
  const count = invited.length;

  function toggle(id: string) {
    setInvited((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <PhoneScreen>
      <View style={styles.column}>
        <ClubStepHeader
          Step="4"
          onBack={() => router.push('/clubs/home-turf')}
          onStepPress={(step) => {
            if (step === 1) router.push('/clubs/identity');
            if (step === 2) router.push('/clubs/sports');
            if (step === 3) router.push('/clubs/home-turf');
          }}
        />
        <View style={styles.step}>
          <View style={styles.title}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textTertiary}>
              STEP 4 OF 4
            </AppText>
            <AppText size={26} weight="semibold" leading={32} tracking={-0.52} color={theme.text}>
              Invite members
            </AppText>
            <AppText size={14} leading={20} color={theme.textSecondary}>
              Send invites to people on Cheza.
            </AppText>
          </View>
          <View style={styles.field}>
            <View style={styles.labelRow}>
              <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textSecondary}>
                INVITE MEMBERS
              </AppText>
              <AppText size={12} color={theme.textTertiary}>
                {inviteCount(count)}
              </AppText>
            </View>
            <ClubPeopleSearch value={query} onChangeText={setQuery} />
            <View style={styles.people}>
              {people.map((person) => (
                <ClubPersonRow
                  key={person.id}
                  name={person.name}
                  handle={person.handle}
                  avatar={person.avatar}
                  Invited={invited.includes(person.id)}
                  onPress={() => toggle(person.id)}
                />
              ))}
            </View>
          </View>
        </View>
      </View>
      <ClubCtaBar
        State={count > 0 ? 'Enabled' : 'Disabled'}
        label={sendLabel(count)}
        onPress={() => {
          const emails = people.filter((person) => invited.includes(person.id)).map((person) => `${person.handle.replace('@', '')}@studio.co`);
          void runRequest(() => sendClubInvites(emails)).then((ok) => {
            if (ok) router.push('/profile');
          });
        }}
        style={styles.cta}
      />
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  column: {
    paddingTop: 62,
    paddingHorizontal: 20,
    gap: 24,
  },
  step: {
    gap: 28,
  },
  title: {
    gap: 6,
  },
  field: {
    gap: 10,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  people: {
    gap: 4,
  },
  cta: {
    position: 'absolute',
    top: 744,
    left: 0,
  },
});
