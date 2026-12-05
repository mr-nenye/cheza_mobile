import { useEffect, useState } from 'react';
import * as Location from 'expo-location';

export type LocationStatus = 'waiting' | 'ready' | 'denied' | 'unavailable';

export type LiveConditions = {
  status: LocationStatus;
  location: string;
  temperature: string;
  condition: string;
  celsius: string;
  date: string;
  latitude: number | null;
  longitude: number | null;
};

type Fix = { latitude: number; longitude: number; location: string };

function today(): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

/** Open-Meteo WMO weather codes, named the way the map header speaks. */
function conditionName(code: number): string {
  if (code === 0) return 'Clear';
  if (code === 1 || code === 2) return 'Mostly clear';
  if (code === 3) return 'Cloudy';
  if (code === 45 || code === 48) return 'Fog';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'Rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Snow';
  if (code >= 95) return 'Thunderstorm';
  return 'Cloudy';
}

function placeLabel(place: Location.LocationGeocodedAddress | undefined): string {
  if (!place) return 'Nearby';
  const city = place.city || place.district || place.subregion || place.name;
  const region = place.region || place.isoCountryCode;
  if (city && region && region !== city) return `${city}, ${region}`;
  return city || region || 'Nearby';
}

async function readWeather(fix: Fix, date: string): Promise<LiveConditions> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${fix.latitude}` +
    `&longitude=${fix.longitude}&current=temperature_2m,weather_code&temperature_unit=celsius`;
  const response = await fetch(url);
  if (!response.ok) {
    return {
      status: 'ready',
      location: fix.location,
      temperature: '--°C',
      condition: '—',
      celsius: '--°F',
      date,
      latitude: fix.latitude,
      longitude: fix.longitude,
    };
  }
  const body = (await response.json()) as {
    current?: { temperature_2m?: number; weather_code?: number };
  };
  const reading = body.current?.temperature_2m;
  const code = body.current?.weather_code;
  if (reading == null || code == null) {
    return {
      status: 'ready',
      location: fix.location,
      temperature: '--°C',
      condition: '—',
      celsius: '--°F',
      date,
      latitude: fix.latitude,
      longitude: fix.longitude,
    };
  }
  const celsius = Math.round(reading);
  const fahrenheit = Math.round((celsius * 9) / 5 + 32);
  return {
    status: 'ready',
    location: fix.location,
    temperature: `${celsius}°C`,
    condition: conditionName(code),
    celsius: `${fahrenheit}°F`,
    date,
    latitude: fix.latitude,
    longitude: fix.longitude,
  };
}

function movedFar(from: { latitude: number; longitude: number }, to: { latitude: number; longitude: number }) {
  const north = (to.latitude - from.latitude) * 111_000;
  const east = (to.longitude - from.longitude) * 111_000 * Math.cos((from.latitude * Math.PI) / 180);
  return Math.hypot(north, east) > 400;
}

/** Used only when the device has no GPS fix, which is the case in the simulator. */
async function networkFix(): Promise<Fix | null> {
  try {
    const response = await fetch('https://ipwho.is/');
    if (!response.ok) return null;
    const body = (await response.json()) as {
      success?: boolean;
      city?: string;
      region_code?: string;
      region?: string;
      latitude?: number;
      longitude?: number;
    };
    if (!body.success || body.latitude == null || body.longitude == null) return null;
    const region = body.region_code || body.region;
    const location = body.city && region ? `${body.city}, ${region}` : body.city || region || 'Nearby';
    return { latitude: body.latitude, longitude: body.longitude, location };
  } catch {
    return null;
  }
}

export function useLiveConditions(): LiveConditions {
  const [value, setValue] = useState<LiveConditions>({
    status: 'waiting',
    location: 'Locating',
    temperature: '--°C',
    condition: '—',
    celsius: '--°F',
    date: today(),
    latitude: null,
    longitude: null,
  });

  useEffect(() => {
    let cancelled = false;
    let subscription: Location.LocationSubscription | null = null;
    let describedAt: { latitude: number; longitude: number } | null = null;
    let deviceFix = false;

    async function publish(position: Location.LocationObject) {
      const { latitude, longitude } = position.coords;
      if (cancelled || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return;
      deviceFix = true;
      const refreshPlace = !describedAt || movedFar(describedAt, position.coords);
      setValue((current) => ({ ...current, latitude, longitude }));
      if (!refreshPlace) return;
      describedAt = { latitude, longitude };
      let location = 'Nearby';
      try {
        const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
        location = placeLabel(place);
      } catch {
        location = 'Nearby';
      }
      if (cancelled) return;
      const next = await readWeather({ latitude, longitude, location }, today());
      if (!cancelled) setValue(next);
    }

    async function useNetwork() {
      const fix = await networkFix();
      if (cancelled || deviceFix) return;
      if (!fix) {
        setValue((current) => ({ ...current, status: 'unavailable', location: 'Location unavailable', date: today() }));
        return;
      }
      describedAt = fix;
      const next = await readWeather(fix, today());
      if (!cancelled && !deviceFix) setValue(next);
    }

    async function load() {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        if (!cancelled) setValue((current) => ({ ...current, status: 'denied', location: 'Location off', date: today() }));
        return;
      }
      const lastKnown = await Location.getLastKnownPositionAsync();
      if (lastKnown) void publish(lastKnown);
      Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }).then(
        (position) => {
          if (!cancelled) void publish(position);
        },
        () => {
          if (!cancelled && !lastKnown) void useNetwork();
        },
      );
      const watch = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, distanceInterval: 0 },
        (position) => {
          void publish(position);
        },
      );
      if (cancelled) {
        watch.remove();
        return;
      }
      subscription = watch;
    }

    load().catch(() => {
      if (!cancelled) void useNetwork();
    });

    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, []);

  return value;
}
