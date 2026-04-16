
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Analyzer from './components/Analyzer';
import DataInsights from './components/DataInsights';
import ModelTheory from './components/ModelTheory';
import PlatformConnectors from './components/PlatformConnectors';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'analyzer':
        return <Analyzer />;
      case 'connectors':
        return <PlatformConnectors />;
      case 'data':
        return <DataInsights />;
      case 'theory':
        return <ModelTheory />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
