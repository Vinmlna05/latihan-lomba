// App.jsx
import React, { useState } from 'react';
import Dashboard from './Pages/Dashboard';
import KelolaReaktor from './Pages/KelolaReaktor';
import RiwayatData from './Pages/RiwayatData';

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