import { InfoScreen } from '../src/screens/InfoScreen';

export default function PrivacyRoute() {
  return (
    <InfoScreen
      title="Privacy"
      body="Cheza stores your name, email, clubs, events, settings, and the photo you upload. The phone reads your location to show the neighborhood, the weather, and the date. You can export this from your account and you can delete the account. Deletion removes the account 30 days later. Session tokens are stored as hashes and expire after 30 days."
    />
  );
}
