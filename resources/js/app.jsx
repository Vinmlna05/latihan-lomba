// App.jsx
import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import KelolaReaktor from './pages/KelolaReaktor';
import RiwayatData from './pages/RiwayatData';

function App() {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const renderPage = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <Dashboard onMenuChange={setActiveMenu} />;
      case 'kelola':
        return <KelolaReaktor onMenuChange={setActiveMenu} />;
      case 'riwayat':
        return <RiwayatData onMenuChange={setActiveMenu} />;
      default:
        return <Dashboard onMenuChange={setActiveMenu} />;
    }
  };

  return renderPage();
}

export default App;