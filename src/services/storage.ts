import AsyncStorage from '@react-native-async-storage/async-storage';
import { SessionUser } from '../types';

const SESSION_KEY = 'session_user';
const BG_KEY = 'background_image';

export async function saveSession(user: SessionUser) {
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export async function getSession(): Promise<SessionUser | null> {
  const raw = await AsyncStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function clearSession() {
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function saveBackground(uri: string) {
  await AsyncStorage.setItem(BG_KEY, uri);
}

export async function getBackground(): Promise<string | null> {
  return await AsyncStorage.getItem(BG_KEY);
}