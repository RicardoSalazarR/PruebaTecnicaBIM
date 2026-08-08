import { Platform } from 'react-native';

const MOCK_SERVER_PORT = 3001;

const DEV_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

export const API_BASE_URL = `http://${DEV_HOST}:${MOCK_SERVER_PORT}`;

export const API_TIMEOUT_MS = 10_000;

export const CURRENCY_CODE = 'MXN';
export const CURRENCY_LOCALE = 'es-MX';
