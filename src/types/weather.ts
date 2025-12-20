export interface WeatherApiResponse {
  success: boolean;
  data: {
    locationName: string;
    geocode: string;
    latitude: number;
    longitude: number;
    forecast: ForecastItem[];
  };
}

export interface ForecastItem {
  startTime: string;
  endTime: string;
  temperature: number;
  maxTemperature: number;
  minTemperature: number;
  humidity: number;
  windSpeed: string;
  windDirection: string;
  precipitationProbability: string | "-";
  weather: string;
  weatherCode: string;
  uvIndex: string | "N/A";
  uvLevel: string | "N/A";
  description: string;
}

export interface ProcessedWeatherData {
  locationName: string;
  geocode: string;
  latitude: number;
  longitude: number;
  region: RegionType;
  currentWeather: {
    startTime: string;
    endTime: string;
    temperature: number;
    maxTemperature: number;
    minTemperature: number;
    humidity: number;
    windSpeed: string;
    windDirection: string;
    precipitationProbability: string | "-";
    uvIndex: string | "N/A";
    uvLevel: string | "N/A";
    weather: string;
    weatherCode: string;
    description: string;
  };
  forecast: ForecastItem[];
}

export type RegionType = 'north' | 'central' | 'south' | 'east' | 'islands';

export interface City {
  id: string;
  name: string;
  englishName: string;
  region: RegionType;
  county: string;
}

export interface RegionInfo {
  key: RegionType;
  name: string;
  cities: City[];
}

export const WEATHER_CODE_MAPPING: Record<string, {
  label: string;
  condition: string;
  color: string;
  iconColor: string;
}> = {
  '01': { label: '晴天', condition: 'sunny', color: '#FFA500', iconColor: '#FFA500' },
  '02': { label: '晴時多雲', condition: 'partly-cloudy', color: '#87CEFA', iconColor: '#87CEFA' },
  '03': { label: '多雲', condition: 'cloudy', color: '#87CEEB', iconColor: '#87CEEB' },
  '04': { label: '陰天', condition: 'overcast', color: '#696969', iconColor: '#696969' },
  '05': { label: '多雲短暫陣雨', condition: 'light-rain', color: '#4682B4', iconColor: '#4682B4' },
  '06': { label: '多雲短暫雨或雪', condition: 'rain-snow', color: '#4169E1', iconColor: '#4169E1' },
  '07': { label: '短暫雨或雪', condition: 'rain-snow', color: '#4169E1', iconColor: '#4169E1' },
  '08': { label: '多雲時晴短暫陣雨', condition: 'light-rain', color: '#4682B4', iconColor: '#4682B4' },
  '09': { label: '陰短暫陣雨', condition: 'rainy', color: '#1E90FF', iconColor: '#1E90FF' },
  '10': { label: '陰短暫雨或雪', condition: 'rain-snow', color: '#4169E1', iconColor: '#4169E1' },
  '11': { label: '陰天', condition: 'overcast', color: '#696969', iconColor: '#696969' },
  '12': { label: '多雲短暫雷陣雨', condition: 'thunderstorm', color: '#483D8B', iconColor: '#483D8B' },
  '13': { label: '晴時多雲短暫雷陣雨', condition: 'thunderstorm', color: '#483D8B', iconColor: '#483D8B' },
  '14': { label: '多雲', condition: 'cloudy', color: '#87CEEB', iconColor: '#87CEEB' },
  '15': { label: '陰短暫雷陣雨', condition: 'thunderstorm', color: '#483D8B', iconColor: '#483D8B' },
  '16': { label: '陰', condition: 'overcast', color: '#696969', iconColor: '#696969' },
  '17': { label: '多雲短暫陣雨或雪', condition: 'rain-snow', color: '#4169E1', iconColor: '#4169E1' },
  '18': { label: '陰短暫陣雨或雪', condition: 'rain-snow', color: '#4169E1', iconColor: '#4169E1' },
  '19': { label: '多雲', condition: 'cloudy', color: '#87CEEB', iconColor: '#87CEEB' },
  '20': { label: '陰', condition: 'overcast', color: '#696969', iconColor: '#696969' },
  '21': { label: '晴', condition: 'sunny', color: '#FFA500', iconColor: '#FFA500' },
  '22': { label: '晴時多雲', condition: 'partly-cloudy', color: '#87CEFA', iconColor: '#87CEFA' },
  '23': { label: '多雲', condition: 'cloudy', color: '#87CEEB', iconColor: '#87CEEB' },
  '24': { label: '陰', condition: 'overcast', color: '#696969', iconColor: '#696969' },
  '25': { label: '晴時多雲偶陣雨', condition: 'light-rain', color: '#4682B4', iconColor: '#4682B4' },
  '26': { label: '多雲時陰偶陣雨', condition: 'rainy', color: '#1E90FF', iconColor: '#1E90FF' },
  '27': { label: '多雲偶陣雨', condition: 'rainy', color: '#1E90FF', iconColor: '#1E90FF' },
  '28': { label: '陰偶陣雨', condition: 'rainy', color: '#1E90FF', iconColor: '#1E90FF' }
};