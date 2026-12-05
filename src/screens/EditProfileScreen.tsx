import { useState, type ReactNode, useMemo } from 'react';
import { useTheme, type ChezaTheme } from '../theme';
import { Image, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Pin from '../../assets/figma/icon-map-pin.svg';
import Chevron from '../../assets/figma/icon-chevron-right.svg';
import Plus from '../../assets/figma/icon-plus-16.svg';
import { AppText } from '../components/AppText';
import { PhoneScreen } from '../components/PhoneScreen';
import { frame } from '../tokens';
import { apiOrigin, runRequest } from '../api/client';
import { GridReveal } from '../components/motion';
import { saveProfile, uploadCover, useCheza } from '../api/session';
import { sportArt } from './discover/sports';


const catalog = ['Basketball', 'Football', 'Chess', 'Boxing', 'Pool', 'Bowling', 'Archery', 'NFL'] as const;
const levels = ['Beginner', 'Mid', 'Pro'] as const;
type Level = (typeof levels)[number];
type SportRow = { sport: string; level: Level };

function artFor(sport: string) {
  const key = sport.toLowerCase() as keyof typeof sportArt;
  return sportArt[key];
}

export function EditProfileScreen() {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    const account = useCheza().user;
  const [name, setName] = useState(account?.name ?? '');
  const [username, setUsername] = useState(account?.username ?? '');
  const [bio, setBio] = useState(account?.bio ?? '');
  const [homeArea, setHomeArea] = useState(account?.homeArea ?? '');
  const [sports, setSports] = useState<SportRow[]>(
    (account?.sports ?? []).map((sport) => ({
      sport: sport.sport,
      level: levels.includes(sport.level as Level) ? (sport.level as Level) : 'Beginner',
    })),
  );
  const [adding, setAdding] = useState(false);
  const remaining = catalog.filter((sport) => !sports.some((row) => row.sport === sport));

  function save() {
    void runRequest(() => saveProfile({ name, bio, username, homeArea, sports })).then((ok) => {
      if (ok) router.back();
    });
  }

  return (
    <PhoneScreen>
      <View style={styles.bar}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <AppText size={15} weight="medium" color={theme.text}>
            Cancel
          </AppText>
        </Pressable>
        <AppText size={16} weight="semibold" color={theme.text}>
          Edit profile
        </AppText>
        <Pressable onPress={save} style={styles.save}>
          <AppText size={14} weight="semibold" color={theme.text}>
            Save
          </AppText>
        </Pressable>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.cover}>
          {account?.coverUrl ? (
            <GridReveal>
              <Image source={{ uri: `${apiOrigin()}${account.coverUrl}` }} style={styles.coverPhoto} />
            </GridReveal>
          ) : null}
          <View style={styles.avatar}>
            <AppText size={18} weight="semibold" color={theme.text}>
              {name.trim().slice(0, 1).toUpperCase()}
            </AppText>
          </View>
          <Pressable
            style={styles.changeCover}
            onPress={() => {
              void runRequest(async () => {
                const ImagePicker = await import('expo-image-picker');
                const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (!permission.granted) throw new Error('Photo access is required to change the cover');
                const picked = await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.6 });
                if (picked.canceled || !picked.assets[0]?.base64) return;
                await uploadCover(picked.assets[0].base64, picked.assets[0].mimeType ?? 'image/jpeg');
              });
            }}
          >
            <AppText size={12} weight="semibold" color={theme.text}>
              Change cover
            </AppText>
          </Pressable>
        </View>
        <Field label="NAME">
          <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor={theme.textTertiary} style={styles.input} />
        </Field>
        <Field label="USERNAME">
          <View style={styles.rowInput}>
            <AppText size={16} color={theme.textSecondary}>
              @
            </AppText>
            <TextInput
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              placeholder="username"
              placeholderTextColor={theme.textTertiary}
              style={styles.flexInput}
            />
          </View>
        </Field>
        <View style={styles.field}>
          <View style={styles.labelRow}>
            <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.4}>
              BIO
            </AppText>
            <AppText size={12} color={theme.textTertiary}>
              {bio.length}/150
            </AppText>
          </View>
          <TextInput
            value={bio}
            onChangeText={(value) => setBio(value.slice(0, 150))}
            multiline
            placeholder="Tell people how you play"
            placeholderTextColor={theme.textTertiary}
            style={[styles.input, styles.bio]}
          />
        </View>
        <Field label="HOME AREA">
          <View style={styles.rowInput}>
            <Pin width={18} height={18} />
            <TextInput
              value={homeArea}
              onChangeText={setHomeArea}
              placeholder="Add a home area"
              placeholderTextColor={theme.textTertiary}
              style={styles.flexInput}
            />
            <Chevron width={16} height={16} />
          </View>
        </Field>
        <View style={styles.field}>
          <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.4}>
            SPORTS AND SKILL LEVEL
          </AppText>
          <AppText size={13} color={theme.textSecondary}>
            Hosts use this to balance pickup games.
          </AppText>
          <View style={styles.sportCard}>
            {sports.map((row) => (
              <View key={row.sport} style={styles.sportRow}>
                {artFor(row.sport) ? <Image source={artFor(row.sport)} style={styles.art} /> : <View style={styles.art} />}
                <AppText size={15} weight="semibold" color={theme.text} style={styles.sportName}>
                  {row.sport}
                </AppText>
                <View style={styles.levels}>
                  {levels.map((level) => {
                    const on = row.level === level;
                    return (
                      <Pressable
                        key={level}
                        onPress={() => setSports((current) => current.map((item) => (item.sport === row.sport ? { ...item, level } : item)))}
                        style={[styles.level, on && styles.levelOn]}
                      >
                        <AppText size={12} weight="semibold" color={on ? theme.onAccent : theme.textSecondary}>
                          {level}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
                <Pressable onPress={() => setSports((current) => current.filter((item) => item.sport !== row.sport))} hitSlop={8}>
                  <AppText size={16} color={theme.textSecondary}>
                    ×
                  </AppText>
                </Pressable>
              </View>
            ))}
            <Pressable style={styles.add} onPress={() => setAdding((value) => !value)}>
              <View style={styles.plus}>
                <Plus width={14} height={14} />
              </View>
              <AppText size={15} weight="medium" color={theme.text}>
                Add a sport
              </AppText>
            </Pressable>
            {adding
              ? remaining.map((sport) => (
                  <Pressable
                    key={sport}
                    style={styles.add}
                    onPress={() => {
                      setSports((current) => [...current, { sport, level: 'Beginner' }]);
                      setAdding(false);
                    }}
                  >
                    <AppText size={14} color={theme.text}>
                      {sport}
                    </AppText>
                  </Pressable>
                ))
              : null}
          </View>
        </View>
      </ScrollView>
    </PhoneScreen>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
const theme = useTheme();
  const styles = useMemo(() => buildStyles(theme), [theme]);
    return (
    <View style={styles.field}>
      <AppText size={12} weight="medium" color={theme.textTertiary} tracking={0.4}>
        {label}
      </AppText>
      {children}
    </View>
  );
}

function buildStyles(theme: ChezaTheme) {
  return StyleSheet.create({
  bar: {
    paddingTop: 70,
    paddingHorizontal: 20,
    height: 112,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingBottom: 12,
  },
  save: {
    backgroundColor: theme.surfaceMuted,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 48, gap: 18, width: frame.width },
  cover: {
    height: 150,
    borderRadius: 20,
    backgroundColor: theme.surface,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  coverPhoto: {
    width: '100%',
    height: 150,
  },
  avatar: {
    position: 'absolute',
    left: 16,
    bottom: -22,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.surfaceMuted,
    borderWidth: 3,
    borderColor: theme.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeCover: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: theme.overlay,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  field: { gap: 8, marginTop: 8 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  input: {
    height: 54,
    borderRadius: 16,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 16,
    color: theme.text,
    fontSize: 16,
  },
  bio: { height: 96, paddingTop: 14, textAlignVertical: 'top' },
  rowInput: {
    height: 54,
    borderRadius: 16,
    backgroundColor: theme.surface,
    borderWidth: 1,
    borderColor: theme.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  flexInput: { flex: 1, color: theme.text, fontSize: 16 },
  sportCard: { borderRadius: 18, backgroundColor: theme.surface, overflow: 'hidden' },
  sportRow: {
    minHeight: 59,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  art: { width: 28, height: 28 },
  sportName: { width: 84 },
  levels: { flex: 1, flexDirection: 'row', backgroundColor: theme.canvas, borderRadius: 12, padding: 3, gap: 2 },
  level: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 9 },
  levelOn: { backgroundColor: theme.accent },
  add: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14 },
  plus: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
}
