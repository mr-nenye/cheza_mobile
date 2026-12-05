import { useEffect, useState } from 'react';
import { useTheme } from '../theme';
import { Pressable, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import Back from '../../assets/figma/icon-back.svg';
import { AppText } from '../components/AppText';
import { PhoneScreen } from '../components/PhoneScreen';
import { api } from '../api/client';

type Place = { name: string; detail: string; sport: string };

export function PlaceScreen() {
const theme = useTheme();
    const { id } = useLocalSearchParams<{ id: string }>();
  const [place, setPlace] = useState<Place | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api<{ spot: { name: string; address: string; sport: string } }>(`/spots/${id}`)
      .then((body) => {
        if (!cancelled) setPlace({ name: body.spot.name, detail: body.spot.address, sport: body.spot.sport });
      })
      .catch(() =>
        api<{ event: { title: string; place: string | null; sport: string } }>(`/events/${id}`)
          .then((body) => {
            if (!cancelled) setPlace({ name: body.event.title, detail: body.event.place ?? '', sport: body.event.sport });
          })
          .catch(() => {
            if (!cancelled) setMissing(true);
          }),
      );
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <PhoneScreen>
      <View style={{ flex: 1, paddingTop: 72, paddingHorizontal: 20, gap: 12 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={28} weight="semibold" color={theme.text}>
          {missing ? 'Nothing here yet' : place?.name || 'Loading'}
        </AppText>
        {place ? (
          <>
            <AppText size={15} color={theme.textSecondary}>
              {place.sport}
            </AppText>
            <AppText size={15} color={theme.textSoft}>
              {place.detail}
            </AppText>
          </>
        ) : null}
      </View>
    </PhoneScreen>
  );
}
