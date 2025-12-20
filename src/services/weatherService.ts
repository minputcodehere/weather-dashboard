import { ProcessedWeatherData, RegionType, WeatherApiResponse } from '../types/weather';
import { API_CONFIG } from '../config/api';
import { createApiError } from '../utils/errorHandler';
import { getCityById } from '../data/cities';
import dayjs from 'dayjs';

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

interface CacheItem<T> {
  data: T;
  timestamp: number;
}

class WeatherService {
  private readonly baseUrl: string;
  private readonly requestTimeout: number;
  private readonly cache = new Map<string, CacheItem<ProcessedWeatherData[]>>();
  private readonly CACHE_DURATION = 10 * 60 * 1000; // 10分鐘快取

  constructor() {
    this.baseUrl = API_CONFIG.baseUrl;
    this.requestTimeout = API_CONFIG.timeout;
  }

  private async makeRequest<T>(endpoint: string): Promise<ApiResponse<T>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.requestTimeout);

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw createApiError(
          `HTTP error! status: ${response.status}`,
          response.status
        );
      }

      const data = await response.json();
      return {
        success: true,
        data,
      };
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw createApiError('請求超時，請稍後再試', undefined, error);
        }
        throw createApiError(`API 請求失敗: ${error.message}`, undefined, error);
      }
      
      throw createApiError('未知的網路錯誤', undefined, error);
    }
  }



  async getMultipleCitiesWeather(cityNames: string[]): Promise<ProcessedWeatherData[]> {
    try {
      const promises = cityNames.map(city => this.getWeatherByCity(city));
      const results = await Promise.allSettled(promises);
      
      return results
        .filter((result): result is PromiseFulfilledResult<ProcessedWeatherData> => result.status === 'fulfilled')
        .map(result => result.value);
    } catch (error) {
      console.error('Failed to fetch multiple cities weather:', error);
      throw error;
    }
  }

  async getWeatherByCity(city: string): Promise<ProcessedWeatherData> {
    try {
      const response = await this.makeRequest<WeatherApiResponse>(API_CONFIG.endpoints.getCityWeather(city));
      const apiData = response.data.data;
      
      const cityInfo = getCityById(city);
      const region = cityInfo?.region || 'north';
      
      const currentWeather = apiData.forecast[0];
      
      const processedData: ProcessedWeatherData = {
        locationName: apiData.locationName,
        geocode: apiData.geocode,
        latitude: apiData.latitude,
        longitude: apiData.longitude,
        region: region,
        currentWeather: {
          startTime: currentWeather.startTime,
          endTime: currentWeather.endTime,
          temperature: currentWeather.temperature,
          maxTemperature: currentWeather.maxTemperature,
          minTemperature: currentWeather.minTemperature,
          humidity: currentWeather.humidity,
          windSpeed: currentWeather.windSpeed,
          windDirection: currentWeather.windDirection,
          precipitationProbability: currentWeather.precipitationProbability,
          uvIndex: currentWeather.uvIndex,
          uvLevel: currentWeather.uvLevel,
          weather: currentWeather.weather,
          weatherCode: currentWeather.weatherCode,
          description: currentWeather.description
        },
        forecast: apiData.forecast
      };
      
      return processedData;
    } catch (error) {
      console.error(`Failed to fetch weather data for ${city}:`, error);
      throw error;
    }
  }

  async getWeatherByRegion(region: RegionType, useCache: boolean = true): Promise<ProcessedWeatherData[]> {
    try {
      const cacheKey = `region-${region}`;
      
      // 檢查快取
      if (useCache && this.cache.has(cacheKey)) {
        const cached = this.cache.get(cacheKey)!;
        const isExpired = dayjs().valueOf() - cached.timestamp > this.CACHE_DURATION;
        
        if (!isExpired) {
          console.log(`Using cached data for region: ${region}`);
          return cached.data;
        } else {
          // 清除過期快取
          this.cache.delete(cacheKey);
        }
      }
      
      console.log(`Fetching fresh data for region: ${region}`);
      const { getCitiesByRegion } = await import('../data/cities');
      const cities = getCitiesByRegion(region);
      const cityNames = cities.map(city => city.name);
      const data = await this.getMultipleCitiesWeather(cityNames);
      
      // 存入快取
      this.cache.set(cacheKey, {
        data,
        timestamp: dayjs().valueOf()
      });
      
      return data;
    } catch (error) {
      console.error(`Failed to fetch weather data for region ${region}:`, error);
      throw error;
    }
  }

  // 清除指定地區的快取
  clearRegionCache(region: RegionType): void {
    const cacheKey = `region-${region}`;
    this.cache.delete(cacheKey);
    console.log(`Cache cleared for region: ${region}`);
  }

  // 清除所有快取
  clearAllCache(): void {
    this.cache.clear();
    console.log('All cache cleared');
  }
}

export const weatherService = new WeatherService();