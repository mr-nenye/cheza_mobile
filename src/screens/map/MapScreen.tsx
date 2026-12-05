import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Add from '../../../assets/figma/icon-add.svg';
import Sun from '../../../assets/figma/icon-messages.svg';
import Moon from '../../../assets/figma/icon-messages-light.svg';
import Recenter from '../../../assets/figma/icon-recenter.svg';
import RecenterLight from '../../../assets/figma/icon-recenter-light.svg';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { FloatingNav } from '../../components/FloatingNav';
import { Skeleton, tap } from '../../components/motion';
import { MapControlButton } from '../../components/MapControlButton';
import { MapPinLabel } from '../../components/MapPinLabel';
import { MapSportPin } from '../../components/MapSportPin';
import { MapTopScrim } from '../../components/MapTopScrim';
import { MapWeatherHeader } from '../../components/MapWeatherHeader';
import { PhoneScreen } from '../../components/PhoneScreen';
import { colors } from '../../tokens';
import { ExploreMap, ExploreMapHandle } from './ExploreMap';
import { MapSpot } from './spots';
import { useLiveConditions } from './useLiveConditions';
import { api } from '../../api/client';
import { useCheza } from '../../api/session';
import { setTheme as setAppTheme, useTheme } from '../../theme';
import { Sport } from '../../components/SportIcon';

export type MapTheme = 'Dark' | 'Light';
export type MapVariant = 'overview' | 'zoomed' | 'preview';

type Props = {
  Theme?: MapTheme;
  variant?: MapVariant;
};

export function MapScreen({ Theme, variant = 'overview' }: Props) {
  const app = useTheme();
  const [override, setOverride] = useState<MapTheme | null>(Theme ?? null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pinZoom, setPinZoom] = useState(variant === 'overview' ? 13.4 : 16);
  const [pinPoints, setPinPoints] = useState<{ id: string; x: number; y: number }[]>([]);
  const [spots, setSpots] = useState<MapSpot[]>([]);
  const [mapReady, setMapReady] = useState(false);
  const [wayIn, setWayIn] = useState(false);
  const sheet = useRef(new Animated.Value(220)).current;
  const conditions = useLiveConditions();
  const account = useCheza();
  const mapRef = useRef<ExploreMapHandle>(null);
  const pinTapAt = useRef(0);
  const theme: MapTheme = override ?? (app.name === 'light' ? 'Light' : 'Dark');
  const light = theme === 'Light';
  const selected = spots.find((spot) => spot.id === selectedId) ?? null;
  const initialZoom = variant === 'overview' ? 13.4 : 16;

  useEffect(() => {
    setOverride(Theme ?? null);
    setSelectedId(null);
  }, [Theme, variant]);

  useEffect(() => {
    let cancelled = false;
    const sports = new Set<string>(['Archery', 'Basketball', 'Boxing', 'Chess', 'Football', 'NFL', 'Pool', 'Bowling']);
    Promise.all([
      api<{ spots: MapSpot[] }>(`/spots?${new URLSearchParams({
        ...(conditions.latitude == null ? {} : { lat: String(conditions.latitude), lng: String(conditions.longitude) }),
        ...(account.user?.settings?.radiusMiles ? { radius: String(account.user.settings.radiusMiles) } : {}),
      })}`).catch(() => ({ spots: [] as MapSpot[] })),
      api<{ events: { id: string; ownerId: string; sport: string; title: string; place: string | null; latitude: number | null; longitude: number | null }[] }>('/events', {
        token: account.token,
      }).catch(() => ({ events: [] })),
    ]).then(([spotBody, eventBody]) => {
      if (cancelled) return;
      const eventPins = eventBody.events.flatMap((event): MapSpot[] => {
        if (event.latitude == null || event.longitude == null || !sports.has(event.sport)) return [];
        return [{
          id: event.id,
          sport: event.sport as Sport,
          name: event.title,
          address: event.place ?? '',
          latitude: event.latitude,
          longitude: event.longitude,
          mine: account.user?.id != null && event.ownerId === account.user.id,
        }];
      });
      const venues = spotBody.spots;
      const next = [...venues, ...eventPins];
      setSpots(next);
      mapRef.current?.setSpots(next);
    });
    return () => {
      cancelled = true;
    };
  }, [account.token, account.user?.id, account.user?.settings?.radiusMiles, conditions.latitude, conditions.longitude]);

  useEffect(() => {
    setWayIn(false);
  }, [selectedId]);

  useEffect(() => {
    Animated.spring(sheet, {
      toValue: selected ? 0 : 220,
      useNativeDriver: true,
      damping: 18,
      stiffness: 180,
    }).start();
  }, [selected, sheet]);

  function recenter() {
    if (conditions.latitude == null || conditions.longitude == null) return;
    tap('light');
    setSelectedId(null);
    mapRef.current?.recenter(conditions.longitude, conditions.latitude);
  }

  const located = conditions.status === 'ready';

  return (
    <PhoneScreen Theme={theme}>
      <ExploreMap
        ref={mapRef}
        theme={theme}
        latitude={conditions.latitude}
        longitude={conditions.longitude}
        selectedId={selectedId}
        initialZoom={initialZoom}
        initialSpotId={null}
        onSelect={(id) => {
          if (id) {
            pinTapAt.current = Date.now();
            setSelectedId(id);
            return;
          }
          if (Date.now() - pinTapAt.current < 350) return;
          setSelectedId(null);
        }}
        onPins={(zoom, pins) => {
          setPinZoom(zoom);
          setPinPoints(pins);
        }}
        onReady={() => setMapReady(true)}
      />
      {located && !mapReady ? (
        <View pointerEvents="none" style={styles.loading}>
          <Skeleton width="70%" height={18} />
          <Skeleton width="46%" height={18} />
          <Skeleton width="58%" height={18} />
        </View>
      ) : null}
      <View pointerEvents="box-none" style={styles.pins}>
        {pinPoints.map((point) => {
          const spot = spots.find((item) => item.id === point.id);
          if (!spot) return null;
          const active = selectedId === spot.id;
          const grown = pinZoom >= 15 || active;
          const size = grown ? 48 : 38;
          return (
            <View
              key={spot.id}
              pointerEvents="box-none"
              style={[styles.pin, { left: point.x - size / 2, top: point.y - size / 2, zIndex: active ? 2 : 1 }]}
            >
              {pinZoom >= 15 ? (
                <View pointerEvents="none" style={styles.pinLabel}>
                  <MapPinLabel label={spot.sport} rotation={labelTurn[spot.id] ?? 0} Theme={theme} />
                </View>
              ) : null}
              <MapSportPin
                Sport={spot.sport}
                State={active ? 'Selected' : 'Default'}
                mine={spot.mine}
                size={size}
                onPress={() => {
                  pinTapAt.current = Date.now();
                  setSelectedId(spot.id);
                }}
              />
            </View>
          );
        })}
      </View>
      <View pointerEvents="none" style={styles.scrim}>
        <MapTopScrim Theme={theme} />
      </View>
      <View pointerEvents="none" style={styles.weather}>
        <MapWeatherHeader
          Theme={theme}
          location={conditions.location}
          temperature={conditions.temperature}
          condition={conditions.condition}
          time={conditions.celsius}
          date={conditions.date}
          loading={conditions.status === 'waiting'}
        />
      </View>
      <View style={styles.controls}>
        <MapControlButton
          Theme={theme}
          Icon={light ? <Moon /> : <Sun />}
          onPress={() => {
            tap('select');
            if (Theme) setOverride(light ? 'Dark' : 'Light');
            else setAppTheme(light ? 'dark' : 'light');
          }}
        />
        {located ? (
          <MapControlButton
            Theme={theme}
            Icon={light ? <RecenterLight /> : <Recenter />}
            onPress={recenter}
          />
        ) : null}
      </View>
      {!located ? (
        <View style={styles.notice}>
          <AppText size={15} weight="semibold" color={light ? colors['Neutral/gray-900'] : colors['Neutral/gray-0']}>
            {conditions.status === 'denied' ? 'Location is off' : conditions.status === 'unavailable' ? 'Location unavailable' : 'Finding you'}
          </AppText>
          <AppText size={13} leading={18} color={colors['Neutral/slate-400']}>
            {conditions.status === 'denied'
              ? 'Turn location on to see games near you. The map stays on the world until then.'
              : conditions.status === 'unavailable'
                ? 'Cheza could not read a location. The map stays on the world view.'
                : 'Waiting for a location fix before the weather and nearby games can load.'}
          </AppText>
        </View>
      ) : null}
      <Animated.View pointerEvents={selected ? 'auto' : 'none'} style={[styles.sheet, { transform: [{ translateY: sheet }] }]}>
        {selected ? (
          <View style={styles.sheetCard}>
            <AppText size={13} weight="medium" color={colors['Neutral/slate-400']}>
              {selected.sport}
            </AppText>
            <AppText size={20} weight="semibold" leading={26} color={colors['Neutral/gray-0']}>
              {selected.name}
            </AppText>
            {wayIn ? (
              <View style={styles.wayIn}>
                {selected.address ? (
                  <AppText size={14} leading={20} color={colors['Neutral/slate-300']}>
                    {selected.address}
                  </AppText>
                ) : (
                  <AppText size={14} leading={20} color={colors['Neutral/slate-300']}>
                    The place opens from here.
                  </AppText>
                )}
                <Button label="Open" onPress={() => router.push(`/place/${selected.id}`)} />
              </View>
            ) : (
              <Pressable onPress={() => setWayIn(true)} style={styles.way}>
                <AppText size={14} weight="semibold" color={colors['Product/link-on-dark']}>
                  The way in
                </AppText>
              </Pressable>
            )}
          </View>
        ) : null}
      </Animated.View>
      <View style={[styles.dock, account.token ? null : styles.dockGuest]}>
        <FloatingNav />
        {account.token ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Add" style={styles.add}>
            <Add />
          </Pressable>
        ) : null}
      </View>
    </PhoneScreen>
  );
}

const labelTurn: Record<string, number> = {
  'employees-only': 5,
  dante: 7,
  'joes-pizza': 4,
  pdt: 7,
  'fellow-barber': 6,
  'death-co': 6,
  'la-colombe': 8,
  supreme: 6,
  mcnally: 3,
  lucien: 5,
  'gentle-monster': 8,
  balthazar: 3,
  'russ-daughters': 6,
  katz: 3,
  glossier: 3,
  'ludlow-coffee': 5,
  'freemans-barber': 7,
  'cafe-integral': 4,
  attaboy: 4,
  'dirt-candy': 8,
};

const styles = StyleSheet.create({
  pins: {
    ...StyleSheet.absoluteFill,
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinLabel: {
    position: 'absolute',
    bottom: 52,
    width: 110,
    alignItems: 'center',
  },
  scrim: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  weather: {
    position: 'absolute',
    left: 20,
    top: 60,
  },
  controls: {
    position: 'absolute',
    left: 346,
    top: 60,
    gap: 8,
  },
  loading: {
    position: 'absolute',
    left: 36,
    right: 36,
    top: 280,
    gap: 14,
  },
  notice: {
    position: 'absolute',
    left: 20,
    right: 20,
    top: 250,
    borderRadius: 18,
    backgroundColor: 'rgba(24,27,37,0.92)',
    padding: 16,
    gap: 6,
  },
  sheet: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 108,
  },
  sheetCard: {
    borderRadius: 24,
    backgroundColor: colors['Neutral/slate-800'],
    padding: 16,
    gap: 8,
  },
  way: { alignSelf: 'flex-start', paddingVertical: 4 },
  wayIn: { gap: 12 },
  card: {
    position: 'absolute',
    left: 51,
  },
  cardDark: {
    top: 254,
  },
  cardLight: {
    top: 274,
  },
  dock: {
    position: 'absolute',
    left: 21,
    top: 766,
    width: 360,
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
  },
  dockGuest: {
    justifyContent: 'center',
  },
  add: {
    width: 74,
    height: 74,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
