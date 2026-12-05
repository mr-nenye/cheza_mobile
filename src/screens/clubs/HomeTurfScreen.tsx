import { useEffect, useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { AppText } from '../../components/AppText';
import { ClubCtaBar } from '../../components/ClubCtaBar';
import { ClubStepHeader } from '../../components/ClubStepHeader';
import { ClubVenueRow } from '../../components/ClubVenueRow';
import { ClubVenueSearch } from '../../components/ClubVenueSearch';
import { PhoneScreen } from '../../components/PhoneScreen';
import { api, runRequest } from '../../api/client';
import { saveClubHome } from '../../api/session';

export function HomeTurfScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [venues, setVenues] = useState<{ name: string; area: string }[]>([]);

  useEffect(() => {
    let cancelled = false;
    api<{ spots: { name: string; address: string }[] }>('/spots')
      .then((body) => {
        if (cancelled) return;
        const needle = query.trim().toLowerCase();
        setVenues(
          body.spots
            .filter((spot) => !needle || spot.name.toLowerCase().includes(needle) || spot.address.toLowerCase().includes(needle))
            .slice(0, 8)
            .map((spot) => ({ name: spot.name, area: spot.address })),
        );
      })
      .catch(() => {
        if (!cancelled) setVenues([]);
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <PhoneScreen>
      <View style={styles.column}>
        <ClubStepHeader
          Step="3"
          onBack={() => router.push('/clubs/sports')}
          onSkip={() => router.push('/clubs/invite')}
          onStepPress={(step) => {
            if (step === 1) router.push('/clubs/identity');
            if (step === 2) router.push('/clubs/sports');
          }}
        />
        <View style={styles.step}>
          <View style={styles.title}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textTertiary}>
              STEP 3 OF 4
            </AppText>
            <AppText size={26} weight="semibold" leading={32} tracking={-0.52} color={theme.text}>
              Home turf
            </AppText>
            <AppText size={14} leading={20} color={theme.textSecondary}>
              Where your team usually meets up or plays.
            </AppText>
          </View>
          <View style={styles.field}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textSecondary}>
              HOME TURF
            </AppText>
            <ClubVenueSearch value={query} onChangeText={setQuery} />
            <View style={styles.list}>
              {venues.map((venue, index) => (
                <View key={venue.name} style={index > 0 ? styles.divider : undefined}>
                  <ClubVenueRow
                    name={venue.name}
                    area={venue.area}
                    Selected={index === selected}
                    onPress={() => setSelected(index)}
                  />
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
      <ClubCtaBar
        State="Enabled"
        onPress={() => {
          const venue = venues[selected];
          const name = venue?.name || query.trim();
          const area = venue?.area || '';
          if (!name) {
            router.push('/clubs/invite');
            return;
          }
          void runRequest(() => saveClubHome(name, area)).then((ok) => {
            if (ok) router.push('/clubs/invite');
          });
        }}
        style={styles.cta}
      />
    </PhoneScreen>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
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
  list: {
    backgroundColor: theme.surface,
    borderRadius: 16,
    overflow: 'hidden',
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  cta: {
    position: 'absolute',
    top: 744,
    left: 0,
  },
});
}
