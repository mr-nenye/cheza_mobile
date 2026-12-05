import Constants from 'expo-constants';
import { toast } from '../components/Toast';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** The API shares the machine that serves the Expo bundle, on port 4000. */
export function apiOrigin() {
  const configured = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
  if (configured) return configured;
  const hostUri = Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;
  const host = hostUri?.split(':')[0];
  return `http://${host || '127.0.0.1'}:4000`;
}

export async function api<T>(path: string, options: { method?: string; body?: unknown; token?: string | null } = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (options.body !== undefined) headers['Content-Type'] = 'application/json';
  if (options.token) headers.Authorization = `Bearer ${options.token}`;
  let response: Response;
  try {
    response = await fetch(`${apiOrigin()}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the Cheza API. Start it with npm start in the backend folder.');
  }
  const text = await response.text();
  const data = text ? (JSON.parse(text) as { error?: string }) : {};
  if (!response.ok) throw new ApiError(response.status, data.error ?? 'Request failed');
  return data as T;
}

export async function runRequest(task: () => Promise<void>) {
  try {
    await task();
    return true;
  } catch (error) {
    const offline = error instanceof ApiError && error.status === 0;
    toast(offline ? 'You’re offline. Check the connection and try again.' : error instanceof Error ? error.message : 'Something went wrong', 'bad');
    return false;
  }
}
