export type AppEnvironment = 'development' | 'production';
export type ApiMode = 'stub' | 'http';

export interface EnvConfig {
  APP_ENV: AppEnvironment;
  API_URL: string;
  API_VERSION: string;
  API_MODE: ApiMode;
  API_TIMEOUT_MS: number;
  IS_DEV: boolean;
}

const isDev = typeof __DEV__ !== 'undefined' ? __DEV__ : true;

export const envConfig: EnvConfig = {
  APP_ENV: isDev ? 'development' : 'production',
  API_URL: isDev ? 'https://dev-api.example.com' : 'https://api.example.com',
  API_VERSION: 'v1',
  API_MODE: 'stub',
  API_TIMEOUT_MS: 10000,
  IS_DEV: isDev,
};
