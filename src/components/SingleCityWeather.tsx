import { useState, useEffect } from 'react';
import { Row, Col, Typography, Space, Alert, Spin } from 'antd';
import { CloudOutlined } from '@ant-design/icons';
import CitySelector from './CitySelector';
import WeatherCard from './WeatherCard';
import { ProcessedWeatherData } from '../types/weather';
import { weatherService } from '../services/weatherService';
import { getCityById } from '../data/cities';

const { Title } = Typography;

const SingleCityWeather = () => {
  const [selectedCityId, setSelectedCityId] = useState<string>('taipei');
  const [weatherData, setWeatherData] = useState<ProcessedWeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeatherData = async (cityId: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const city = getCityById(cityId);
      if (!city) {
        setError('無法找到該城市');
        return;
      }

      const data = await weatherService.getWeatherByCity(city.name);
      setWeatherData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '獲取天氣資料時發生錯誤';
      setError(errorMessage);
      console.error('Error fetching weather data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCityChange = (cityId: string) => {
    setSelectedCityId(cityId);
  };

  const handleRefresh = () => {
    if (selectedCityId) {
      fetchWeatherData(selectedCityId);
    }
  };

  useEffect(() => {
    if (selectedCityId) {
      fetchWeatherData(selectedCityId);
    }
  }, [selectedCityId]);

  return (
    <div>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
        <CloudOutlined /> 城市天氣查詢
      </Title>
      
      <Row justify="center" style={{ marginBottom: 32 }}>
        <Col xs={24} sm={16} md={12} lg={8}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <CitySelector
              selectedCityId={selectedCityId}
              onCityChange={handleCityChange}
              loading={loading}
              placeholder="選擇要查詢的城市"
            />
          </Space>
        </Col>
      </Row>

      {error && (
        <Row justify="center" style={{ marginBottom: 24 }}>
          <Col xs={24} sm={20} md={16}>
            <Alert
              message="錯誤"
              description={error}
              type="error"
              showIcon
              closable
              onClose={() => setError(null)}
            />
          </Col>
        </Row>
      )}

      {loading && !weatherData && (
        <Row justify="center" style={{ marginBottom: 24 }}>
          <Col>
            <Spin size="large" tip="正在獲取天氣資料..." />
          </Col>
        </Row>
      )}

      {weatherData && (
        <Row justify="center">
          <Col xs={24} sm={20} md={16} lg={12}>
            <WeatherCard
              weather={weatherData}
              loading={loading}
              showRefresh={true}
              onRefresh={handleRefresh}
              size="large"
            />
          </Col>
        </Row>
      )}
    </div>
  );
};

export default SingleCityWeather;