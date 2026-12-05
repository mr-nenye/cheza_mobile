import { Stack } from 'expo-router';
import { DiscoverScreen } from '../../src/screens/discover/DiscoverScreen';

export default function DiscoverRoute() {
  return (
    <>
      <Stack.Screen options={{ animation: 'none' }} />
      <DiscoverScreen />
    </>
  );
}
