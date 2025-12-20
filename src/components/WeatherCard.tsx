import { Card, Row, Col, Statistic, Tag, Typography, Space, Divider, Button } from 'antd';
import { 
  DropboxOutlined,
  CompassOutlined,
  SunOutlined,
  CloudOutlined,
  CloudDownloadOutlined,
  ThunderboltOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { ProcessedWeatherData, WEATHER_CODE_MAPPING } from '../types/weather';
import { formatTimeRange, formatUpdateTime } from '../utils/dateFormatter';

const { Text, Title } = Typography;

interface WeatherCardProps {
  weather: ProcessedWeatherData;
  loading?: boolean;
  showRefresh?: boolean;
  onRefresh?: () => void;
  size?: 'small' | 'default' | 'large';
}

const WeatherCard = ({ 
  weather, 
  loading = false, 
  showRefresh = false,
  onRefresh,
  size = 'default'
}: WeatherCardProps) => {
  const getWeatherIcon = (weatherCode?: string) => {
    if (!weatherCode) return <CloudOutlined style={{ color: '#87CEEB', fontSize: '24px' }} />;
    
    const weatherInfo = WEATHER_CODE_MAPPING[weatherCode];
    if (!weatherInfo) return <CloudOutlined style={{ color: '#87CEEB', fontSize: '24px' }} />;
    
    const iconMap: Record<string, React.ReactElement> = {
      'sunny': <SunOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'partly-cloudy': <CloudOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'cloudy': <CloudOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'overcast': <CloudOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'light-rain': <CloudDownloadOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'rainy': <CloudDownloadOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'rain-snow': <CloudDownloadOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />,
      'thunderstorm': <ThunderboltOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />
    };
    
    return iconMap[weatherInfo.condition] || <CloudOutlined style={{ color: weatherInfo.iconColor, fontSize: '24px' }} />;
  };

  const getTemperatureColor = (temp?: number) => {
    if (!temp) return '#52c41a';
    if (temp >= 30) return '#ff4d4f';
    if (temp >= 25) return '#faad14';
    if (temp >= 20) return '#52c41a';
    if (temp >= 15) return '#1890ff';
    return '#722ed1';
  };

  const getUVLevel = (uvIndex?: string) => {
    if (!uvIndex || uvIndex === 'N/A') return { level: '未知', color: 'default' };
    const index = parseInt(uvIndex);
    if (isNaN(index)) return { level: '未知', color: 'default' };
    if (index <= 2) return { level: '低', color: 'green' };
    if (index <= 5) return { level: '中等', color: 'orange' };
    if (index <= 7) return { level: '高', color: 'red' };
    if (index <= 10) return { level: '很高', color: 'purple' };
    return { level: '極高', color: 'magenta' };
  };

  const currentWeather = weather.currentWeather;
  const uvLevel = getUVLevel(currentWeather.uvIndex);
  const weatherInfo = currentWeather.weatherCode ? WEATHER_CODE_MAPPING[currentWeather.weatherCode] : null;

  const cardTitle = (
    <Space>
      {getWeatherIcon(currentWeather.weatherCode)}
      <span>{weather.locationName}</span>
      {showRefresh && (
        <Button 
          type="text" 
          icon={<ReloadOutlined />} 
          onClick={onRefresh}
          loading={loading}
          size="small"
        />
      )}
    </Space>
  );

  const cardExtra = (
    <Tag color={weatherInfo?.color || 'blue'}>
      {weatherInfo?.label || currentWeather.weather || '未知'}
    </Tag>
  );

  if (size === 'small') {
    return (
      <Card
        size="small"
        title={cardTitle}
        extra={cardExtra}
        loading={loading}
        style={{ marginBottom: 16, height: '180px' }}
        styles={{ body: { height: '120px', display: 'flex', flexDirection: 'column' } }}
      >
        <Row gutter={8}>
          <Col span={12}>
            <Statistic
              title="溫度"
              value={currentWeather.temperature}
              suffix="°C"
              valueStyle={{ color: getTemperatureColor(currentWeather.temperature), fontSize: '18px' }}
            />
          </Col>
          <Col span={12}>
            <Statistic
              title="濕度"
              value={currentWeather.humidity}
              suffix="%"
              valueStyle={{ fontSize: '18px' }}
            />
          </Col>
        </Row>
        <div style={{ marginTop: 8, flex: 1, overflow: 'hidden' }}>
          <Text 
            type="secondary" 
            style={{ 
              fontSize: '12px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: '1.4'
            }}
          >
            {currentWeather.description || currentWeather.weather}
          </Text>
        </div>
      </Card>
    );
  }

  return (
    <Card
      title={cardTitle}
      extra={cardExtra}
      loading={loading}
      style={{ marginBottom: 16 }}
    >
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12}>
          <Space direction="vertical" style={{ width: '100%' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={2} style={{ color: getTemperatureColor(currentWeather.temperature), margin: 0 }}>
                {currentWeather.temperature}°C
              </Title>
              <div style={{ marginTop: 8 }}>
                <Text type="secondary">
                  最高 {currentWeather.maxTemperature}°C / 最低 {currentWeather.minTemperature}°C
                </Text>
              </div>
            </div>
            
            <Divider style={{ margin: '12px 0' }} />
            
            <Text strong style={{ display: 'block', marginBottom: 8 }}>
              天氣概況
            </Text>
            <Text>{currentWeather.description || currentWeather.weather}</Text>
          </Space>
        </Col>

        <Col xs={24} sm={12}>
          <Row gutter={[8, 8]}>
            <Col span={12}>
              <Statistic
                title="濕度"
                value={currentWeather.humidity || '--'}
                suffix="%"
                prefix={<DropboxOutlined />}
                valueStyle={{ fontSize: '16px' }}
              />
            </Col>
            <Col span={12}>
              <Statistic
                title="降雨機率"
                value={currentWeather.precipitationProbability === '-' ? '--' : currentWeather.precipitationProbability}
                suffix="%"
                prefix={<CloudDownloadOutlined />}
                valueStyle={{ fontSize: '16px' }}
              />
            </Col>
            <Col span={12}>
              <Statistic
                title="風速"
                value={currentWeather.windSpeed}
                suffix="km/h"
                prefix={<CompassOutlined />}
                valueStyle={{ fontSize: '16px' }}
              />
            </Col>
            <Col span={12}>
              <Statistic
                title="紫外線指數"
                value={currentWeather.uvIndex === 'N/A' ? '--' : currentWeather.uvIndex}
                prefix={<SunOutlined />}
                valueStyle={{ fontSize: '16px' }}
              />
            </Col>
          </Row>
        </Col>
      </Row>

      <Divider />

      <Row gutter={16}>
        <Col xs={24} sm={8}>
          <Space direction="vertical" size="small">
            <Text strong>風向</Text>
            <Text>{currentWeather.windDirection}</Text>
          </Space>
        </Col>
        <Col xs={24} sm={8}>
          <Space direction="vertical" size="small">
            <Text strong>紫外線等級</Text>
            <Tag color={uvLevel.color}>{currentWeather.uvIndex === 'N/A' ? '--' : currentWeather.uvIndex} - {currentWeather.uvLevel === 'N/A' ? uvLevel.level : currentWeather.uvLevel}</Tag>
          </Space>
        </Col>
        <Col xs={24} sm={8}>
          <Space direction="vertical" size="small">
            <Text strong>時間範圍</Text>
            <Text style={{ fontSize: '12px' }}>
              {formatTimeRange(currentWeather.startTime, currentWeather.endTime)}
            </Text>
          </Space>
        </Col>
      </Row>

      {size === 'large' && (
        <>
          <Divider />
          <div style={{ textAlign: 'center' }}>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              更新時間: {formatUpdateTime()}
            </Text>
          </div>
        </>
      )}
    </Card>
  );
};

export default WeatherCard;