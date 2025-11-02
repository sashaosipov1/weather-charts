import React from 'react';
import { Layout, theme } from 'antd';
import ChartsPage from './pages/ChartsPage';

const { Header, Content, Footer } = Layout;


const App: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        
      </Header>
      <Content style={{ padding: '0 48px', margin: '16px 0'  }}>
        <div
          style={{
            background: colorBgContainer,
            minHeight: 280,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          <ChartsPage />
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Ant Design ©{new Date().getFullYear()} Created by Osipov Aleksandr
      </Footer>
    </Layout>
  );
};

export default App;