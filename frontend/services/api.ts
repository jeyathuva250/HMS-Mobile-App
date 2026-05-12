import axios from 'axios';
import { getApiBaseUrl } from '../utils/api-base-url';
import { getToken } from '../utils/storage';

const baseURL = getApiBaseUrl();
if (__DEV__ && baseURL) {
  // Confirm URL when debugging “cannot reach server” (Metro terminal / device logs).
  console.log('[api] base URL:', baseURL);
}

export const api = axios.create({ baseURL, timeout: 30000 });

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
