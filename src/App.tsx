import { useState } from 'react';
import { Layout, Menu, ConfigProvider, theme } from 'antd';
import { CloudOutlined, GlobalOutlined } from '@ant-design/icons';
import SingleCityWeather from './components/SingleCityWeather';
import TaiwanRegionalWeather from './components/TaiwanRegionalWeather';

const { Header, Content } = Layout;

const App = () => {
  const [currentPage, setCurrentPage] = useState('single');

  const menuItems = [
    {
      key: 'single',
      icon: <CloudOutlined />,
      label: '城市查詢',
    },
    {
      key: 'regional',
      icon: <GlobalOutlined />,
      label: '地區總覽',
    },
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'single':
        return <SingleCityWeather />;
      case 'regional':
        return <TaiwanRegionalWeather />;
      default:
        return <SingleCityWeather />;
    }
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ padding: '0 24px', background: '#001529' }}>
          <div style={{ 
            color: 'white', 
            fontSize: '20px', 
            fontWeight: 'bold',
            float: 'left',
            lineHeight: '64px'
          }}>
            台灣天氣預報
          </div>
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[currentPage]}
            items={menuItems}
            onClick={(e) => setCurrentPage(e.key)}
            style={{ 
              justifyContent: 'flex-end',
              flex: 1,
              minWidth: 0
            }}
          />
        </Header>
        <Content style={{ padding: '24px', background: '#f0f2f5' }}>
          {renderContent()}
        </Content>
      </Layout>
    </ConfigProvider>
  );
};

export default App;
