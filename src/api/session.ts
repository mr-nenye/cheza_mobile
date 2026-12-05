import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';
import { api } from './client';

const SESSION_KEY = 'cheza.session';
const DRAFT_KEY = 'cheza.draft';
const CLUB_KEY = 'cheza.club';

export type AccountSettings = {
  radiusMiles: number | null;
  invites: boolean;
  reminders: boolean;
  scores: boolean;
  messages: boolean;
  visibility: 'everyone' | 'only-me';
  going: boolean;
  availability: string;
  pushToken: string;
};

export type Account = {
  id: string;
  name: string;
  email: string;
  bio: string;
  username: string;
  homeArea: string;
  sports: { sport: string; level: string }[];
  verified: boolean;
  coverUrl?: string;
  settings?: AccountSettings;
  blocked?: string[];
};

export type ClubRecord = {
  id: string;
  name: string;
  colour: string;
  sports: string[];
  home_name: string | null;
};

type Snapshot = {
  ready: boolean;
  token: string | null;
  user: Account | null;
  clubs: ClubRecord[];
  pendingEmail: string;
  verificationCode: string;
  resetCode: string;
  featured: ListedEvent | null;
};

export type SetupDetails = {
  players?: number;
  level?: string;
  side?: string;
  opponent?: string;
  teamId?: string | null;
  repeat?: string;
  days?: number[];
  sessions?: number;
  endless?: boolean;
};

type EventDraft = {
  id: string | null;
  sport: string;
  format: string;
  title: string;
  details: SetupDetails;
};

let snapshot: Snapshot = {
  ready: false,
  token: null,
  user: null,
  clubs: [],
  pendingEmail: '',
  verificationCode: '',
  resetCode: '',
  featured: null,
};

let eventDraft: EventDraft = {
  id: null,
  sport: '',
  format: 'pickup',
  title: '',
  details: {},
};

let discoverWeek: ListedEvent[] = [];
const listeners = new Set<() => void>();

function emit() {
  snapshot = { ...snapshot };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCheza() {
  return useSyncExternalStore(subscribe, () => snapshot, () => snapshot);
}

function token() {
  if (!snapshot.token) throw new Error('Sign in before continuing');
  return snapshot.token;
}

function persistToken(value: string | null) {
  if (Platform.OS === 'web') return;
  const write = value ? SecureStore.setItemAsync(SESSION_KEY, value) : SecureStore.deleteItemAsync(SESSION_KEY);
  void write.catch(() => undefined);
}

function persistDraft() {
  if (Platform.OS === 'web') return;
  const write = eventDraft.id
    ? SecureStore.setItemAsync(DRAFT_KEY, JSON.stringify(eventDraft))
    : SecureStore.deleteItemAsync(DRAFT_KEY);
  void write.catch(() => undefined);
}

function persistClub() {
  if (Platform.OS === 'web') return;
  const write = clubId ? SecureStore.setItemAsync(CLUB_KEY, clubId) : SecureStore.deleteItemAsync(CLUB_KEY);
  void write.catch(() => undefined);
}

export function currentDraft() {
  return eventDraft;
}

export async function registerPushToken() {
  if (!snapshot.token || !snapshot.user?.settings) return;
  const settings = snapshot.user.settings;
  if (!settings.invites && !settings.reminders && !settings.scores && !settings.messages) return;
  try {
    const Notifications = await import('expo-notifications');
    const permission = await Notifications.requestPermissionsAsync();
    if (permission.status !== 'granted') return;
    const push = await Notifications.getExpoPushTokenAsync();
    await api('/me/push', { method: 'POST', token: snapshot.token, body: { token: push.data } });
  } catch {
    // Push delivery waits for a development build and EXPO_ACCESS_TOKEN.
  }
}

export async function restoreSession() {
  if (Platform.OS === 'web') {
    snapshot = { ...snapshot, ready: true };
    emit();
    return;
  }
  try {
    const stored = await SecureStore.getItemAsync(SESSION_KEY);
    if (!stored) return;
    const draft = await SecureStore.getItemAsync(DRAFT_KEY);
    const club = await SecureStore.getItemAsync(CLUB_KEY);
    if (draft) {
      const parsed = JSON.parse(draft) as EventDraft;
      eventDraft = { ...parsed, details: parsed.details ?? {} };
    }
    clubId = club;
    snapshot = { ...snapshot, token: stored };
    await refreshAccount();
    await registerPushToken();
  } catch {
    snapshot = { ...snapshot, token: null, user: null, clubs: [] };
    persistToken(null);
  } finally {
    snapshot = { ...snapshot, ready: true };
    emit();
  }
}

function providerExtra() {
  return (Constants.expoConfig?.extra ?? {}) as { appleBundleId?: string; googleWebClientId?: string };
}

async function adoptSession(body: { token: string; user: Account }) {
  snapshot = { ...snapshot, token: body.token, user: body.user };
  persistToken(body.token);
  emit();
  await refreshAccount();
}

export async function continueWithApple() {
  if (!providerExtra().appleBundleId) throw new Error('Apple sign-in is not configured');
  const Apple = await import('expo-apple-authentication');
  const credential = await Apple.signInAsync({
    requestedScopes: [Apple.AppleAuthenticationScope.FULL_NAME, Apple.AppleAuthenticationScope.EMAIL],
  });
  const body = await api<{ token: string; user: Account }>('/auth/apple', {
    method: 'POST',
    body: { identityToken: credential.identityToken, name: credential.fullName?.givenName ?? '' },
  });
  await adoptSession(body);
}

export async function continueWithGoogle() {
  const webClientId = providerExtra().googleWebClientId;
  if (!webClientId) throw new Error('Google sign-in is not configured');
  const google = await import('@react-native-google-signin/google-signin');
  google.GoogleSignin.configure({ webClientId });
  const result = await google.GoogleSignin.signIn();
  const idToken = result.data?.idToken;
  if (!idToken) throw new Error('Google did not return a sign-in');
  const body = await api<{ token: string; user: Account }>('/auth/google', { method: 'POST', body: { idToken } });
  await adoptSession(body);
}

export async function login(email: string, password: string) {
  const body = await api<{ token: string; user: Account }>('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  snapshot = { ...snapshot, token: body.token, user: body.user };
  persistToken(body.token);
  emit();
  await refreshAccount();
}

export async function signup(name: string, email: string, password: string) {
  const body = await api<{ user: Account }>('/auth/signup', {
    method: 'POST',
    body: { name, email, password },
  });
  snapshot = { ...snapshot, pendingEmail: body.user.email, verificationCode: '' };
  emit();
}

export async function resendVerification() {
  const email = snapshot.pendingEmail;
  if (!email) throw new Error('Start sign-up again to get a new code');
  await api('/auth/resend', { method: 'POST', body: { email } });
}

export async function verify(code: string) {
  const body = await api<{ token: string; user: Account }>('/auth/verify', {
    method: 'POST',
    body: { email: snapshot.pendingEmail, code },
  });
  snapshot = { ...snapshot, token: body.token, user: body.user, verificationCode: '' };
  persistToken(body.token);
  emit();
  await refreshAccount();
}

export async function forgot(email: string) {
  await api('/auth/forgot', { method: 'POST', body: { email } });
  snapshot = { ...snapshot, pendingEmail: email.trim().toLowerCase(), resetCode: '' };
  emit();
}

export async function resetPassword(password: string, code: string) {
  await api('/auth/reset', {
    method: 'POST',
    body: { token: code, password, email: snapshot.pendingEmail },
  });
  snapshot = { ...snapshot, resetCode: '' };
  emit();
}

export async function refreshAccount() {
  if (!snapshot.token) return;
  const me = await api<{ user: Account }>('/me', { token: snapshot.token });
  const clubs = await api<{ clubs: ClubRecord[] }>('/me/clubs', { token: snapshot.token });
  snapshot = { ...snapshot, user: me.user, clubs: clubs.clubs };
  emit();
}

export async function saveSettings(patch: Partial<AccountSettings>) {
  const me = await api<{ user: Account }>('/me/settings', { method: 'PATCH', token: token(), body: patch });
  snapshot = { ...snapshot, user: me.user };
  emit();
}

export async function changeEmail(password: string, email: string) {
  const me = await api<{ user: Account }>('/me/email', {
    method: 'POST',
    token: token(),
    body: { password, email },
  });
  snapshot = { ...snapshot, user: me.user, pendingEmail: me.user.email, verificationCode: '' };
  emit();
}

export async function uploadCover(data: string, contentType: string) {
  const me = await api<{ user: Account }>('/me/cover', { method: 'POST', token: token(), body: { data, contentType } });
  snapshot = { ...snapshot, user: me.user };
  emit();
}

export async function saveBlocked(ids: string[]) {
  const me = await api<{ user: Account }>('/me/blocked', { method: 'PUT', token: token(), body: { ids } });
  snapshot = { ...snapshot, user: me.user };
  emit();
}

export async function saveProfile(input: { name: string; bio: string; username: string; homeArea: string; sports: { sport: string; level: string }[] }) {
  const auth = token();
  const me = await api<{ user: Account }>('/me', { method: 'PATCH', token: auth, body: input });
  snapshot = { ...snapshot, user: me.user };
  emit();
}

export async function changePassword(current: string, next: string) {
  const body = await api<{ signedOut: number; token: string }>('/me/password', {
    method: 'POST',
    token: token(),
    body: { current, next },
  });
  snapshot = { ...snapshot, token: body.token };
  persistToken(body.token);
  emit();
  return body;
}

export async function scheduleDeletion() {
  return api<{ deletionAt: string }>('/me/delete', { method: 'POST', token: token() });
}

export async function restoreAccount() {
  await api('/me/restore', { method: 'POST', token: token() });
}

export async function logout() {
  if (snapshot.token) {
    try {
      await api('/me/logout', { method: 'POST', token: snapshot.token });
    } catch {
      // The session is already gone. Clear the phone either way.
    }
  }
  snapshot = { ...snapshot, token: null, user: null, clubs: [] };
  persistToken(null);
  emit();
}

export async function saveClubIdentity(name: string, colour: string) {
  const auth = token();
  if (eventClub()) {
    await api(`/clubs/${eventClub()}`, { method: 'PATCH', token: auth, body: { name, colour } });
  } else {
    const created = await api<{ club: { id: string } }>('/clubs', { method: 'POST', token: auth, body: { name, colour } });
    clubId = created.club.id;
    persistClub();
  }
  await refreshAccount();
}

let clubId: string | null = null;

function eventClub() {
  return clubId;
}

export async function saveClubSports(sports: string[]) {
  if (!clubId) throw new Error('Name the club before choosing sports');
  await api(`/clubs/${clubId}/sports`, { method: 'PUT', token: token(), body: { sports } });
  await refreshAccount();
}

export async function saveClubHome(name: string, address: string) {
  if (!clubId) return;
  await api(`/clubs/${clubId}/home`, { method: 'PUT', token: token(), body: { name, address } });
  await refreshAccount();
}

export async function sendClubInvites(emails: string[]) {
  if (!clubId) return;
  await api(`/clubs/${clubId}/invites`, { method: 'POST', token: token(), body: { emails } });
  clubId = null;
  persistClub();
  await refreshAccount();
}

export function rememberSport(sport: string) {
  eventDraft = { ...eventDraft, sport };
}

export function rememberTitle(title: string) {
  eventDraft = { ...eventDraft, title };
}

export function rememberDetails(patch: SetupDetails) {
  eventDraft = { ...eventDraft, details: { ...eventDraft.details, ...patch } };
}

export function currentDetails() {
  return eventDraft.details;
}

const formats: Record<string, string> = {
  Pickup: 'pickup',
  Versus: 'versus',
  Recurring: 'recurring',
  Tournament: 'tournament',
};

export async function openEventDraft(kind: string, sport: string) {
  const auth = token();
  const format = formats[kind] ?? kind.toLowerCase();
  eventDraft = { ...eventDraft, sport: sport || eventDraft.sport, format };
  if (!eventDraft.id) {
    const created = await api<{ event: { id: string } }>('/events', {
      method: 'POST',
      token: auth,
      body: { sport: eventDraft.sport, format, title: eventDraft.title },
    });
    eventDraft = { ...eventDraft, id: created.event.id };
    persistDraft();
  }
}

export async function loadDraftEvent() {
  if (!eventDraft.id) return null;
  const body = await api<{
    event: {
      id: string;
      sport: string;
      format: string;
      title: string;
      place: string | null;
      day: number | null;
      timeMinutes: number | null;
      duration: number | null;
      paid: boolean;
    };
  }>(`/events/${eventDraft.id}`, { token: token() });
  return body.event;
}

export async function saveEventDetails() {
  if (!eventDraft.id) return;
  await api(`/events/${eventDraft.id}`, {
    method: 'PATCH',
    token: token(),
    body: { title: eventDraft.title, details: eventDraft.details },
  });
}

export async function saveSchedule(input: { day: number; timeMinutes: number; duration: number; place: string }) {
  const auth = token();
  if (!eventDraft.id) await openEventDraft(eventDraft.format, eventDraft.sport);
  await api(`/events/${eventDraft.id}/schedule`, { method: 'PUT', token: auth, body: input });
}

export async function saveEventInvites(names: string[]) {
  const auth = token();
  if (!eventDraft.id) return;
  await api(`/events/${eventDraft.id}/invites`, { method: 'POST', token: auth, body: { names } });
}

export type PublishedSnapshot = {
  title: string;
  format: string;
  sport: string;
  place: string | null;
  day: number | null;
  timeMinutes: number | null;
  details?: SetupDetails;
};

let lastPublished: PublishedSnapshot | null = null;

export function publishedEvent() {
  return lastPublished;
}

export async function publishDraft() {
  const auth = token();
  if (!eventDraft.id) await openEventDraft(eventDraft.format, eventDraft.sport);
  if (eventDraft.format === 'versus' || eventDraft.format === 'tournament') {
    await api(`/events/${eventDraft.id}/pay`, { method: 'POST', token: auth });
  }
  const published = await api<{ event: PublishedSnapshot }>(`/events/${eventDraft.id}/publish`, { method: 'POST', token: auth });
  lastPublished = published.event;
  eventDraft = { id: null, sport: '', format: 'pickup', title: '', details: {} };
  persistDraft();
}

export type ListedEvent = {
  id: string;
  sport: string;
  format: string;
  title: string;
  place: string | null;
  day: number | null;
  timeMinutes: number | null;
  players: number;
  details: {
    capacity?: number;
    filled?: number;
    kind?: string;
    when?: string;
    distance?: string;
    known?: string;
  };
};

export async function loadDiscover() {
  const body = await api<{ week: ListedEvent[] }>('/discover');
  discoverWeek = body.week;
  return body.week;
}

export function selectFeatured(id: string) {
  snapshot = { ...snapshot, featured: discoverWeek.find((event) => event.id === id) ?? null };
  emit();
}

export async function joinFeatured() {
  const id = snapshot.featured?.id;
  if (!id) throw new Error('Choose an event first');
  await api(`/events/${id}/join`, { method: 'POST', token: token() });
}

export async function leaveFeatured() {
  const id = snapshot.featured?.id;
  if (!id) throw new Error('Choose an event first');
  await api(`/events/${id}/join`, { method: 'DELETE', token: token() });
}

export function pendingCode() {
  return snapshot.verificationCode;
}

export function pendingEmail() {
  return snapshot.pendingEmail;
}

export function pendingReset() {
  return snapshot.resetCode;
}
