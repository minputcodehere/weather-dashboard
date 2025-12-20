import { Select, Space, Typography } from 'antd';
import { EnvironmentOutlined } from '@ant-design/icons';
import { REGIONS } from '../data/cities';
import { City } from '../types/weather';

const { Text } = Typography;

interface CitySelectorProps {
  selectedCityId?: string;
  onCityChange: (cityId: string) => void;
  loading?: boolean;
  placeholder?: string;
  style?: React.CSSProperties;
}

const CitySelector = ({ selectedCityId, onCityChange, loading = false, placeholder = "請選擇城市", style }: CitySelectorProps) => {
  const renderCityOption = (city: City) => (
    <Select.Option key={city.id} value={city.id}>
      <Space>
        <EnvironmentOutlined />
        {city.name}
        <Text type="secondary" style={{ fontSize: '12px' }}>
          ({city.englishName})
        </Text>
      </Space>
    </Select.Option>
  );

  const renderRegionGroup = () => {
    return REGIONS.map(region => (
      <Select.OptGroup key={region.key} label={region.name}>
        {region.cities.map(renderCityOption)}
      </Select.OptGroup>
    ));
  };

  return (
    <Select
      value={selectedCityId}
      onChange={onCityChange}
      placeholder={placeholder}
      loading={loading}
      style={{ width: '100%', minWidth: 200, ...style }}
      size="large"
      showSearch
      filterOption={(input, option) => {
        const city = REGIONS
          .flatMap(region => region.cities)
          .find(city => city.id === option?.value);
        
        if (!city) return false;
        
        const searchText = input.toLowerCase();
        return (
          city.name.toLowerCase().includes(searchText) ||
          city.county.toLowerCase().includes(searchText) ||
          city.englishName.toLowerCase().includes(searchText)
        );
      }}
      optionFilterProp="children"
    >
      {renderRegionGroup()}
    </Select>
  );
};

export default CitySelector;