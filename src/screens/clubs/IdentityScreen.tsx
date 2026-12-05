import { useState, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../../theme';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import Shield from '../../../assets/figma/club-shield-plus.svg';
import Plus from '../../../assets/figma/club-plus.svg';
import { AppText } from '../../components/AppText';
import { ClubCtaBar } from '../../components/ClubCtaBar';
import { ClubInput } from '../../components/ClubInput';
import { ClubStepHeader } from '../../components/ClubStepHeader';
import { ClubSwatch } from '../../components/ClubSwatch';
import { PhoneScreen } from '../../components/PhoneScreen';
import { runRequest } from '../../api/client';
import { toast } from '../../components/Toast';
import { GridReveal } from '../../components/motion';
import { saveClubIdentity } from '../../api/session';
import { colors, frame, radius } from '../../tokens';

const colours = [
  colors['Green/green-500'],
  colors['Blue/blue-500'],
  colors['Red/red-500'],
  colors['Orange/orange-500'],
  colors['Yellow/yellow-500'],
  colors['Purple/purple-500'],
  colors['Sky/sky-500'],
  '#FB4BA3',
];

const contentWidth = frame.width - 40;
const swatchGap = (contentWidth - colours.length * 36) / (colours.length - 1);

type Props = {
  initialName?: string;
};

export function IdentityScreen({ initialName = '' }: Props) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const [name, setName] = useState(initialName);
  const [colour, setColour] = useState(0);
  const [crest, setCrest] = useState<string | null>(null);
  const ready = name.trim().length > 0;

  async function pickCrest() {
    const ImagePicker = await import('expo-image-picker');
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      toast('Photo access is off', 'bad');
      return;
    }
    const picked = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
    if (!picked.canceled && picked.assets[0]?.uri) setCrest(picked.assets[0].uri);
  }
  const ring = colours[colour];

  return (
    <PhoneScreen>
      <View style={styles.column}>
        <ClubStepHeader Step="1" onBack={() => router.back()} />
        <View style={styles.step}>
          <View style={styles.title}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textTertiary}>
              STEP 1 OF 4
            </AppText>
            <AppText size={26} weight="semibold" leading={32} tracking={-0.52} color={theme.text}>
              Identity
            </AppText>
            <AppText size={14} leading={20} color={theme.textSecondary}>
              Give your team a crest, a name, and a colour.
            </AppText>
          </View>
          <View style={styles.crestBlock}>
            <Pressable accessibilityRole="button" accessibilityLabel="Add crest" onPress={() => { void pickCrest(); }} style={[styles.crest, { backgroundColor: ring }]}>
              <View style={styles.crestInner}>
                {crest ? (
                  <GridReveal>
                    <Image source={{ uri: crest }} style={styles.crestImage} />
                  </GridReveal>
                ) : (
                  <>
                    <Shield width={52} height={52} />
                    <AppText size={16} weight="semibold" color={theme.textSoft}>
                      Add crest
                    </AppText>
                  </>
                )}
              </View>
              <View style={styles.add}>
                <Plus width={20} height={20} />
              </View>
            </Pressable>
            <AppText size={13} leading={18} color={theme.textSecondary}>
              Upload a crest or logo (PNG, JPG)
            </AppText>
          </View>
          <View style={styles.field}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textSecondary}>
              NAME
            </AppText>
            <ClubInput value={name} onChangeText={setName} />
          </View>
          <View style={styles.field}>
            <AppText size={12} weight="medium" leading={16} tracking={0.48} color={theme.textSecondary}>
              CLUB COLOUR
            </AppText>
            <View style={styles.swatches}>
              {colours.map((item, index) => (
                <View
                  key={item}
                  style={[styles.swatchSlot, { left: index * (36 + swatchGap) - 5 }]}
                >
                  <ClubSwatch Selected={index === colour} Colour={item} onPress={() => setColour(index)} />
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
      <ClubCtaBar
        State={ready ? 'Enabled' : 'Disabled'}
        onPress={() => {
          void runRequest(() => saveClubIdentity(name.trim(), colours[colour])).then((ok) => {
            if (ok) router.push('/clubs/sports');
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
  crestBlock: {
    alignItems: 'center',
    gap: 14,
  },
  crest: {
    width: 224,
    height: 224,
    borderRadius: radius['Radius/radius-full'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  crestInner: {
    width: 212,
    height: 212,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.surface,
    borderWidth: 5,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    overflow: 'hidden',
  },
  crestImage: {
    width: 212,
    height: 212,
  },
  add: {
    position: 'absolute',
    left: 168,
    top: 164,
    width: 44,
    height: 44,
    borderRadius: radius['Radius/radius-full'],
    backgroundColor: theme.paper,
    borderWidth: 4,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  field: {
    gap: 10,
  },
  swatches: {
    height: 36,
    width: contentWidth,
  },
  swatchSlot: {
    position: 'absolute',
    top: -5,
  },
  cta: {
    position: 'absolute',
    top: 744,
    left: 0,
  },
});
}
