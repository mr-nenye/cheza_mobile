import { useCallback, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { ImageSourcePropType, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import Sun from '../../assets/figma/icon-sun.svg';
import Settings from '../../assets/figma/icon-settings.svg';
import Pencil from '../../assets/figma/icon-pencil.svg';
import Check from '../../assets/figma/icon-check.svg';
import Chevron from '../../assets/figma/icon-chevron-16.svg';
import Plus from '../../assets/figma/icon-plus-16.svg';
import { AppText } from '../components/AppText';
import { ActionDock } from '../components/ActionDock';
import { MapControlButton } from '../components/MapControlButton';
import { PhoneScreen } from '../components/PhoneScreen';
import { ProfileClubRow } from '../components/ProfileClubRow';
import { colors, frame } from '../tokens';
import { refreshAccount, useCheza } from '../api/session';
import { SignInGate } from '../components/SignInGate';
import { Arrive, DigitRoll } from '../components/motion';

const lowerEast = require('../../assets/figma/club-lower-east.png');
const hudson = require('../../assets/figma/club-hudson.png');
const pier = require('../../assets/figma/club-pier2.png');


const clubArt = [lowerEast, hudson, pier];

export function ProfileScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const account = useCheza();
  useFocusEffect(
    useCallback(() => {
      if (account.token) void refreshAccount();
    }, [account.token]),
  );
  if (!account.ready) return <PhoneScreen><View /></PhoneScreen>;
  if (!account.token) {
    return (
      <SignInGate
        title="Sign in to see your profile"
        body="Games, clubs, and settings stay with your account. You can still look around the map without one."
      />
    );
  }
  const name = account.user?.name ?? '';
  const bio = account.user?.bio ?? '';
  const clubs = account.clubs.map((club, index) => ({
    name: club.name,
    avatar: clubArt[index % clubArt.length] as ImageSourcePropType,
  }));

  return (
    <PhoneScreen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View>
          <View style={styles.cover}>
            <LinearGradient
              colors={[theme.scrim35, theme.scrim0, theme.scrim0, theme.canvas]}
              locations={[0, 0.35, 0.6, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.controls}>
              <MapControlButton Icon={<Sun />} />
              <MapControlButton Icon={<Settings />} onPress={() => router.push('/settings')} />
              <MapControlButton Icon={<Pencil />} onPress={() => router.push('/edit-profile')} />
            </View>
          </View>
          <View style={styles.identity}>
            <View style={styles.avatarRow}>
              <View style={styles.avatar}>
                <AppText size={22} weight="semibold" color={theme.text}>
                  {name.trim().slice(0, 1).toUpperCase()}
                </AppText>
                <View style={styles.verified}>
                  <Check />
                </View>
              </View>
              <View style={styles.tags}>
                <Stat value="0" label="Following" />
                <Stat value="0" label="Followers" />
              </View>
            </View>
            <View style={styles.bioBlock}>
              <AppText size={28} weight="semibold" leading={34} tracking={-0.56} color={theme.text}>
                {name}
              </AppText>
              <AppText size={15} leading={22} color={theme.textSecondary}>
                {bio}
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.events}>
          <View style={styles.sectionHead}>
            <AppText size={17} weight="semibold" leading={24} tracking={-0.4316} color={theme.text}>
              Events
            </AppText>
          </View>
          <AppText size={14} leading={20} color={theme.textSecondary}>
            No events yet
          </AppText>
        </View>
        <View style={styles.clubs}>
          <View style={styles.clubHead}>
            <AppText size={16} weight="medium" leading={24} color={theme.textSecondary}>
              Clubs
            </AppText>
            <Pressable style={styles.seeAll} onPress={() => router.push('/clubs/identity')}>
              <AppText size={14} weight="medium" color={theme.textSecondary}>
                See all
              </AppText>
              <Chevron />
            </Pressable>
          </View>
          <View style={styles.list}>
            {clubs.map((club, index) => (
              <Arrive key={club.name} index={index}>
                <ProfileClubRow name={club.name} avatar={club.avatar} />
              </Arrive>
            ))}
            <Pressable style={styles.create} onPress={() => router.push('/clubs/identity')}>
              <View style={styles.add}>
                <Plus />
              </View>
              <AppText size={15} weight="semibold" color={theme.text} style={styles.createLabel}>
                Create a team or club
              </AppText>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <ActionDock Active="Profile" fade />
    </PhoneScreen>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.stat}>
      <DigitRoll value={Number(value) || 0} color={theme.text} />
      <AppText size={13} weight="medium" color={theme.textSecondary}>
        {label}
      </AppText>
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingBottom: 130, width: frame.width },
  cover: {
    height: 300,
    overflow: 'hidden',
    backgroundColor: theme.surface,
  },
  controls: {
    position: 'absolute',
    right: 16,
    top: 60,
    width: 40,
    gap: 8,
  },
  coverImage: {
    width: frame.width,
    height: 300,
  },
  identity: {
    marginTop: -64,
    paddingHorizontal: 20,
    gap: 16,
    width: frame.width,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  avatar: {
    width: 104,
    height: 104,
    borderRadius: 9999,
    borderWidth: 4,
    borderColor: theme.canvas,
    backgroundColor: theme.surface,
  },
  avatarImage: {
    width: 96,
    height: 96,
    borderRadius: 9999,
  },
  verified: {
    position: 'absolute',
    left: 80,
    top: 74,
    width: 22,
    height: 22,
    borderRadius: 9999,
    backgroundColor: colors['Blue/blue-500'],
    borderWidth: 3,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tags: {
    flexDirection: 'row',
    gap: 16,
    paddingBottom: 10,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bioBlock: {
    gap: 6,
  },
  events: {
    paddingTop: 28,
    gap: 14,
    width: frame.width,
  },
  tileScroll: {
    width: frame.width,
    flexGrow: 0,
  },
  sectionHead: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  tiles: {
    paddingHorizontal: 20,
    gap: 10,
  },
  clubs: {
    paddingTop: 28,
    paddingHorizontal: 20,
    gap: 14,
  },
  clubHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  list: {
    backgroundColor: theme.surface,
    borderRadius: 24,
    overflow: 'hidden',
  },
  create: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: theme.surfaceMuted,
  },
  add: {
    width: 36,
    height: 36,
    borderRadius: 9999,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors['Product/avatar-6'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  createLabel: {
    flex: 1,
  },
});
}
