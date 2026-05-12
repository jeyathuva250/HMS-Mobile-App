import Constants from 'expo-constants';
import { Platform } from 'react-native';

const API_PREFIX = '/api';
const DEFAULT_BACKEND_PORT = 8080;

/** Host running Metro / dev server (LAN IP or emulator alias), without port. */
function devMachineHost(): string | undefined {
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    return hostUri.split(':')[0];
  }
  const dbg = Constants.expoGoConfig?.debuggerHost;
  if (dbg) {
    return dbg.split(':')[0];
  }
  return undefined;
}

function apiUrlFromExpoExtra(): string | undefined {
  const extra = Constants.expoConfig?.extra as { EXPO_PUBLIC_API_URL?: string } | undefined;
  const v = extra?.EXPO_PUBLIC_API_URL?.trim();
  return v || undefined;
}

/**
 * Base URL for Axios (includes `/api`).
 * Uses EXPO_PUBLIC_API_URL from `.env` (loaded in app.config.js) or Expo `extra`.
 * In dev without either, falls back to the machine running Metro (local backend only).
 */
export function getApiBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL?.trim() || apiUrlFromExpoExtra();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, '');
  }

  if (!__DEV__) {
    return '';
  }

  if (Platform.OS === 'web') {
    return `http://localhost:${DEFAULT_BACKEND_PORT}${API_PREFIX}`;
  }

  const host = devMachineHost();
  if (host) {
    return `http://${host}:${DEFAULT_BACKEND_PORT}${API_PREFIX}`;
  }

  return `http://localhost:${DEFAULT_BACKEND_PORT}${API_PREFIX}`;
}
