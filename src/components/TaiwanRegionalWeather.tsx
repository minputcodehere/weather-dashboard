import { useState, useEffect } from 'react';
import { Row, Col, Typography, Tabs, Spin, Alert, Card, Statistic, Tag } from 'antd';
import { 
  GlobalOutlined,
  DashboardOutlined as TemperatureOutlined,
  DropboxOutlined
} from '@ant-design/icons';
import WeatherCard from './WeatherCard';
import { ProcessedWeatherData } from '../types/weather';
import { REGIONS } from '../data/cities';
import { weatherService } from '../services/weatherService';

const { Title, Text } = Typography;

interface RegionWeatherStats {
  averageTemp: number;
  averageHumidity: number;
  totalCities: number;
  hottestCity: string;
  coldestCity: string;
}

const TaiwanRegionalWeather = () => {
  const [activeRegion, setActiveRegion] = useState<string>('north');
  const [weatherData, setWeatherData] = useState<{ [key: string]: ProcessedWeatherData[] }>({});
  const [loadingRegions, setLoadingRegions] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const fetchRegionWeatherData = async (region: string, forceRefresh: boolean = false) => {
    try {
      setLoadingRegions(prev => new Set(prev).add(region));
      setError(null);
      
      console.log(`Fetching weather data for region: ${region}`);
      const regionData = await weatherService.getWeatherByRegion(region as any, !forceRefresh);
      
      setWeatherData(prevData => ({
        ...prevData,
        [region]: regionData
      }));
      
    } catch (regionError) {
      console.error(`Failed to fetch data for region ${region}:`, regionError);
      const errorMessage = regionError instanceof Error ? regionError.message : `載入${region}地區資料失敗`;
      setError(errorMessage);
      
      // 確保該地區有空陣列，避免重複載入
      setWeatherData(prevData => ({
        ...prevData,
        [region]: []
      }));
    } finally {
      setLoadingRegions(prev => {
        const newSet = new Set(prev);
        newSet.delete(region);
        return newSet;
      });
    }
  };

  const handleTabChange = async (regionKey: string) => {
    setActiveRegion(regionKey);
    
    // 如果該地區資料未載入，才去載入
    if (!weatherData[regionKey]) {
      await fetchRegionWeatherData(regionKey);
    }
  };


  const calculateRegionStats = (regionData: ProcessedWeatherData[]): RegionWeatherStats => {
    if (regionData.length === 0) {
      return {
        averageTemp: 0,
        averageHumidity: 0,
        totalCities: 0,
        hottestCity: '',
        coldestCity: ''
      };
    }

    const validTempData = regionData.filter(weather => weather.currentWeather.temperature != null);
    const validHumidityData = regionData.filter(weather => weather.currentWeather.humidity != null);
    
    if (validTempData.length === 0) {
      return {
        averageTemp: 0,
        averageHumidity: validHumidityData.length > 0 ? 
          Math.round(validHumidityData.reduce((sum, weather) => sum + (weather.currentWeather.humidity || 0), 0) / validHumidityData.length) : 0,
        totalCities: regionData.length,
        hottestCity: '',
        coldestCity: ''
      };
    }

    const totalTemp = validTempData.reduce((sum, weather) => sum + (weather.currentWeather.temperature || 0), 0);
    const totalHumidity = validHumidityData.reduce((sum, weather) => sum + (weather.currentWeather.humidity || 0), 0);
    
    const hottest = validTempData.reduce((max, weather) => 
      (weather.currentWeather.temperature || 0) > (max.currentWeather.temperature || 0) ? weather : max
    , validTempData[0]);
    
    const coldest = validTempData.reduce((min, weather) => 
      (weather.currentWeather.temperature || 0) < (min.currentWeather.temperature || 0) ? weather : min
    , validTempData[0]);

    return {
      averageTemp: Math.round(totalTemp / validTempData.length),
      averageHumidity: validHumidityData.length > 0 ? Math.round(totalHumidity / validHumidityData.length) : 0,
      totalCities: regionData.length,
      hottestCity: hottest.locationName,
      coldestCity: coldest.locationName
    };
  };

  const renderRegionOverview = (regionData: ProcessedWeatherData[]) => {
    const stats = calculateRegionStats(regionData);
    
    return (
      <Card 
        size="small" 
        style={{ marginBottom: 16 }}
        title="地區概況"
        extra={
          <Tag color="blue">
            {stats.totalCities} 個城市
          </Tag>
        }
      >
        <Row gutter={16}>
          <Col span={6}>
            <Statistic
              title="平均溫度"
              value={stats.averageTemp}
              suffix="°C"
              prefix={<TemperatureOutlined />}
              valueStyle={{ fontSize: '16px' }}
            />
          </Col>
          <Col span={6}>
            <Statistic
              title="平均濕度"
              value={stats.averageHumidity}
              suffix="%"
              prefix={<DropboxOutlined />}
              valueStyle={{ fontSize: '16px' }}
            />
          </Col>
          <Col span={6}>
            <div>
              <Text type="secondary" style={{ fontSize: '12px' }}>最高溫</Text>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                {stats.hottestCity}
              </div>
            </div>
          </Col>
          <Col span={6}>
            <div>
              <Text type="secondary" style={{ fontSize: '12px' }}>最低溫</Text>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                {stats.coldestCity}
              </div>
            </div>
          </Col>
        </Row>
      </Card>
    );
  };

  useEffect(() => {
    // 只預載入北部地區（預設選中的地區）
    fetchRegionWeatherData('north');
  }, []);

  const tabItems = REGIONS.map(region => {
    const regionData = weatherData[region.key] || [];
    const isLoading = loadingRegions.has(region.key);
    
    const renderContent = () => {
      if (isLoading) {
        return (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <Spin size="large" tip={`正在載入${region.name}天氣資料...`} />
          </div>
        );
      }
      
      if (regionData.length === 0) {
        return (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <Text type="secondary">暫無資料</Text>
          </div>
        );
      }
      
      return (
        <Row gutter={[16, 16]}>
          {regionData.map(weather => (
            <Col xs={24} sm={12} md={8} lg={6} key={weather.locationName}>
              <WeatherCard
                weather={weather}
                loading={false}
                size="small"
              />
            </Col>
          ))}
        </Row>
      );
    };
    
    return {
      key: region.key,
      label: region.name,
      children: (
        <div>
          {regionData.length > 0 && renderRegionOverview(regionData)}
          {renderContent()}
        </div>
      )
    };
  });

  return (
    <div>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>
        <GlobalOutlined /> 全台天氣總覽
      </Title>

      {error && (
        <Alert
          message="錯誤"
          description={error}
          type="error"
          showIcon
          closable
          onClose={() => setError(null)}
          style={{ marginBottom: 24 }}
        />
      )}


      <Tabs
        activeKey={activeRegion}
        onChange={handleTabChange}
        type="card"
        items={tabItems}
      />
    </div>
  );
};

export default TaiwanRegionalWeather;