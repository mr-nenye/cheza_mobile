import { useState } from 'react';
import { useTheme } from '../theme';
import { Pressable, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import Back from '../../assets/figma/icon-back.svg';
import { AppText } from '../components/AppText';
import { PhoneScreen } from '../components/PhoneScreen';
import { colors } from '../tokens';

const help = [
  {
    ask: 'How do I join a game?',
    reply: 'Open Discover, pick an event, and tap Join. You can leave it again from the same screen.',
  },
  {
    ask: 'When is there a fee?',
    reply: 'Pickup and recurring games are free. Versus and tournament ask for a hosting fee before they go live.',
  },
  {
    ask: 'Why does the map ask for location?',
    reply: 'Location names your neighborhood and shows the weather. The map stays on the world view until a fix arrives.',
  },
];

export function HelpScreen() {
const theme = useTheme();
    const [open, setOpen] = useState<number | null>(0);
  return (
    <PhoneScreen>
      <ScrollView contentContainerStyle={{ paddingTop: 72, paddingHorizontal: 20, paddingBottom: 40, gap: 16 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={32} weight="semibold" color={theme.text}>
          Help and support
        </AppText>
        <AppText size={15} leading={22} color={theme.textSecondary}>
          Email help@cheza.app if a join, a payment, or a login does not do what the screen says.
        </AppText>
        <View style={{ gap: 12 }}>
          {help.map((item, index) => {
            const shown = open === index;
            return (
              <View key={item.ask} style={{ gap: 8 }}>
                <Pressable
                  onPress={() => setOpen(shown ? null : index)}
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '86%',
                    backgroundColor: colors['Blue/blue-500'],
                    borderRadius: 18,
                    borderBottomRightRadius: 6,
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                  }}
                >
                  <AppText size={15} weight="medium" leading={20} color={theme.text}>
                    {item.ask}
                  </AppText>
                </Pressable>
                {shown ? (
                  <View
                    style={{
                      alignSelf: 'flex-start',
                      maxWidth: '86%',
                      backgroundColor: theme.surface,
                      borderRadius: 18,
                      borderBottomLeftRadius: 6,
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                    }}
                  >
                    <AppText size={15} leading={22} color={theme.textSoft}>
                      {item.reply}
                    </AppText>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </PhoneScreen>
  );
}

export function InfoScreen({ title, body }: { title: string; body: string }) {
const theme = useTheme();
    return (
    <PhoneScreen>
      <ScrollView contentContainerStyle={{ paddingTop: 72, paddingHorizontal: 20, paddingBottom: 40, gap: 16 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={32} weight="semibold" color={theme.text}>
          {title}
        </AppText>
        <AppText size={16} leading={24} color={theme.textSoft}>
          {body}
        </AppText>
        <View />
      </ScrollView>
    </PhoneScreen>
  );
}
