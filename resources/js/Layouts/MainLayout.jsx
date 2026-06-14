// layouts/MainLayout.jsx
import React from 'react';
import { styles } from '../styles/styles';
import Sidebar from './Sidebar';
import Icon from '../components/common/Icon';

const MainLayout = ({ children, activeMenu, onMenuChange, pageTitle }) => {
  return (
    <div style={styles.container}>
      <Sidebar activeMenu={activeMenu} onMenuChange={onMenuChange} />
      
      <main style={styles.mainContent}>
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <Icon name={activeMenu === 'kelola' ? 'kelola' : activeMenu === 'riwayat' ? 'history' : 'dashboard'} size={20} />
            <h1 style={styles.pageTitle}>{pageTitle || 'BioFlow Monitoring'}</h1>
          </div>
          <div style={styles.headerActions}>
            <Icon name="bell" size={20} style={styles.headerIcon} />
            <Icon name="settings" size={20} style={styles.headerIcon} />
            <img 
              src="https://via.placeholder.com/40x40?text=👤" 
              alt="Profil User" 
              style={styles.profilePic} 
            />
          </div>
        </div>
        
        {children}
      </main>
    </div>
  );
};

export default MainLayout;