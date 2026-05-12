import axios from 'axios';
import { getApiBaseUrl } from './api-base-url';

export function axiosUserMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return fallback;
  }
  const body = error.response?.data;
  const apiMsg = typeof body?.message === 'string' ? body.message : undefined;
  if (apiMsg) return apiMsg;
  if (error.request && !error.response) {
    const base = getApiBaseUrl() || '(no URL)';
    return `Cannot reach ${base}. In frontend/.env set EXPO_PUBLIC_API_URL to your hosted API (example: https://your-app.azurewebsites.net/api), then restart with npx expo start --clear.`;
  }
  return fallback;
}
