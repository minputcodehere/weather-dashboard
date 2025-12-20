export const API_CONFIG = {
  baseUrl: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 10000, // 10 seconds
  endpoints: {
    getCityWeather: (city: string) => `/weather/${encodeURIComponent(city)}`,
  },
} as const;