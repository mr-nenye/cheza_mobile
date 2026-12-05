import { useEffect, useState } from 'react';
import { useTheme } from '../theme';
import { Pressable, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Back from '../../assets/figma/icon-back.svg';
import { AppText } from '../components/AppText';
import { PhoneScreen } from '../components/PhoneScreen';
import { SignInGate } from '../components/SignInGate';
import { toast } from '../components/Toast';
import { api } from '../api/client';
import { saveBlocked, useCheza } from '../api/session';

type Person = { id: string; name: string };

export function BlockedScreen() {
const theme = useTheme();
    const account = useCheza();
  const saved = account.user?.blocked ?? [];
  const [blocked, setBlocked] = useState<Person[]>(saved.map((id) => ({ id, name: id })));
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<Person[]>([]);

  useEffect(() => {
    const q = query.trim();
    if (!account.token || q.length < 2) {
      setHits([]);
      return;
    }
    let cancelled = false;
    api<{ people: Person[] }>(`/discover/accounts?q=${encodeURIComponent(q)}`, { token: account.token })
      .then((body) => {
        if (!cancelled) setHits(body.people.filter((person) => !blocked.some((item) => item.id === person.id)));
      })
      .catch(() => {
        if (!cancelled) setHits([]);
      });
    return () => {
      cancelled = true;
    };
  }, [account.token, blocked, query]);

  if (!account.ready) return <PhoneScreen><View /></PhoneScreen>;
  if (!account.token) {
    return <SignInGate title="Sign in to block people" body="Blocked people stay out of your search once you have an account." />;
  }

  function save(next: Person[]) {
    const previous = blocked;
    setBlocked(next);
    void saveBlocked(next.map((person) => person.id)).then(
      () => toast('Saved'),
      (error: unknown) => {
        setBlocked(previous);
        toast(error instanceof Error ? error.message : 'Could not save', 'bad');
      },
    );
  }

  return (
    <PhoneScreen>
      <View style={{ flex: 1, paddingTop: 72, paddingHorizontal: 20, gap: 16 }}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Back">
          <Back width={20} height={20} />
        </Pressable>
        <AppText size={32} weight="semibold" color={theme.text}>
          Blocked people
        </AppText>
        <AppText size={14} leading={20} color={theme.textSecondary}>
          Search by name. Blocked people stay out of your search results.
        </AppText>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search people"
          placeholderTextColor={theme.textTertiary}
          style={{ color: theme.text, fontSize: 16, borderBottomWidth: 1, borderColor: theme.border, paddingVertical: 12 }}
        />
        {hits.map((person) => (
          <Pressable key={person.id} onPress={() => save([...blocked, person])}>
            <AppText size={16} weight="semibold" color={theme.text}>
              Block {person.name}
            </AppText>
          </Pressable>
        ))}
        {query.trim().length >= 2 && hits.length === 0 ? (
          <AppText size={14} color={theme.textSecondary}>
            No one matches that name.
          </AppText>
        ) : null}
        {blocked.map((person) => (
          <Pressable key={person.id} onPress={() => save(blocked.filter((item) => item.id !== person.id))}>
            <AppText size={15} color={theme.text}>
              {person.name}
            </AppText>
            <AppText size={12} color={theme.link}>
              Unblock
            </AppText>
          </Pressable>
        ))}
        {blocked.length === 0 ? (
          <AppText size={14} color={theme.textSecondary}>
            You have not blocked anyone.
          </AppText>
        ) : null}
      </View>
    </PhoneScreen>
  );
}
