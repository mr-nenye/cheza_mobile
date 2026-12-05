import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { PhoneScreen } from '../../components/PhoneScreen';
import { EventCtaBar } from '../../components/events/EventControls';
import { CheckoutSheet, ReviewBody, useDraftReview } from './ReviewScreen';
import { runRequest } from '../../api/client';
import { publishDraft } from '../../api/session';
import { celebrate } from '../../components/Toast';

export function VersusPaymentScreen() {
  const [method, setMethod] = useState<'apple' | 'visa'>('apple');
  const draft = useDraftReview('versus');
  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ReviewBody
          step="4"
          total="4"
          hero={draft.hero}
          rows={draft.rows}
          onSetup={() => router.push('/events/versus')}
          onDetails={() => router.push('/events/when-where')}
        />
      </ScrollView>
      <View style={styles.cta}>
        <EventCtaBar
          label="Continue"
          onPress={() => {
            void runRequest(() => publishDraft()).then((ok) => {
              if (ok) celebrate('You’re on', 'People can find this match on Discover.', () => router.push('/events/published'));
            });
          }}
        />
      </View>
      <View style={styles.overlay} />
      <CheckoutSheet
        title="Pay to send your challenge"
        body="A one-time fee for this match. It covers booking, scoring, and the head-to-head record."
        lines={[
          { label: 'Versus match hosting', value: '$4.99' },
          { label: 'Service fee', value: '$0.50' },
        ]}
        total="$5.49"
        method={method}
        onMethod={setMethod}
        onPay={() => {
          void runRequest(() => publishDraft()).then((ok) => {
            if (ok) celebrate('You’re on', 'People can find this match on Discover.', () => router.push('/events/published'));
          });
        }}
        onBack={() => router.back()}
      />
    </PhoneScreen>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingTop: 62, paddingHorizontal: 20, paddingBottom: 150 },
  cta: { position: 'absolute', left: 0, bottom: 0 },
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(8,10,15,0.72)' },
});
