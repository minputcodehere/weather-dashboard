import { City, RegionInfo } from '../types/weather';

export const TAIWAN_CITIES: City[] = [
  // 北部地區 (由北到南)
  { id: 'keelung', name: '基隆市', englishName: 'Keelung City', region: 'north', county: '基隆市' },
  { id: 'taipei', name: '臺北市', englishName: 'Taipei City', region: 'north', county: '臺北市' },
  { id: 'new-taipei', name: '新北市', englishName: 'New Taipei City', region: 'north', county: '新北市' },
  { id: 'taoyuan', name: '桃園市', englishName: 'Taoyuan City', region: 'north', county: '桃園市' },
  { id: 'hsinchu-city', name: '新竹市', englishName: 'Hsinchu City', region: 'north', county: '新竹市' },
  { id: 'hsinchu-county', name: '新竹縣', englishName: 'Hsinchu County', region: 'north', county: '新竹縣' },
  { id: 'miaoli', name: '苗栗縣', englishName: 'Miaoli County', region: 'north', county: '苗栗縣' },

  // 中部地區 (由北到南)
  { id: 'taichung', name: '臺中市', englishName: 'Taichung City', region: 'central', county: '臺中市' },
  { id: 'changhua', name: '彰化縣', englishName: 'Changhua County', region: 'central', county: '彰化縣' },
  { id: 'nantou', name: '南投縣', englishName: 'Nantou County', region: 'central', county: '南投縣' },
  { id: 'yunlin', name: '雲林縣', englishName: 'Yunlin County', region: 'central', county: '雲林縣' },

  // 南部地區 (由北到南)
  { id: 'chiayi-county', name: '嘉義縣', englishName: 'Chiayi County', region: 'south', county: '嘉義縣' },
  { id: 'chiayi-city', name: '嘉義市', englishName: 'Chiayi City', region: 'south', county: '嘉義市' },
  { id: 'tainan', name: '臺南市', englishName: 'Tainan City', region: 'south', county: '臺南市' },
  { id: 'kaohsiung', name: '高雄市', englishName: 'Kaohsiung City', region: 'south', county: '高雄市' },
  { id: 'pingtung', name: '屏東縣', englishName: 'Pingtung County', region: 'south', county: '屏東縣' },

  // 東部地區 (由北到南)
  { id: 'yilan', name: '宜蘭縣', englishName: 'Yilan County', region: 'east', county: '宜蘭縣' },
  { id: 'hualien', name: '花蓮縣', englishName: 'Hualien County', region: 'east', county: '花蓮縣' },
  { id: 'taitung', name: '臺東縣', englishName: 'Taitung County', region: 'east', county: '臺東縣' },

  // 離島地區 (由西到東)
  { id: 'penghu', name: '澎湖縣', englishName: 'Penghu County', region: 'islands', county: '澎湖縣' },
  { id: 'kinmen', name: '金門縣', englishName: 'Kinmen County', region: 'islands', county: '金門縣' },
  { id: 'lienchiang', name: '連江縣', englishName: 'Lienchiang County', region: 'islands', county: '連江縣' }
];

export const REGIONS: RegionInfo[] = [
  {
    key: 'north',
    name: '北部地區',
    cities: TAIWAN_CITIES.filter(city => city.region === 'north')
  },
  {
    key: 'central',
    name: '中部地區',
    cities: TAIWAN_CITIES.filter(city => city.region === 'central')
  },
  {
    key: 'south',
    name: '南部地區',
    cities: TAIWAN_CITIES.filter(city => city.region === 'south')
  },
  {
    key: 'east',
    name: '東部地區',
    cities: TAIWAN_CITIES.filter(city => city.region === 'east')
  },
  {
    key: 'islands',
    name: '離島地區',
    cities: TAIWAN_CITIES.filter(city => city.region === 'islands')
  }
];

export const getCityById = (id: string): City | undefined => {
  return TAIWAN_CITIES.find(city => city.id === id);
};

export const getCitiesByRegion = (region: string): City[] => {
  return TAIWAN_CITIES.filter(city => city.region === region);
};