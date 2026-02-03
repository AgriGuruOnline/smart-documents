import React, { useState } from 'react';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import ExportDocs from './pages/ExportDocs';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' ? <Dashboard /> : <ExportDocs />}
    </DashboardLayout>
  );
}

export default App;
