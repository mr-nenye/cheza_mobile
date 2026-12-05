import { Stack } from 'expo-router';
import { MapScreen } from '../../src/screens/map/MapScreen';

export default function MapRoute() {
  return (
    <>
      <Stack.Screen options={{ animation: 'none' }} />
      <MapScreen />
    </>
  );
}
