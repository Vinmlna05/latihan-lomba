// layouts/Sidebar.jsx
import React from 'react';
import { styles } from '../styles/styles';
import Icon from '../components/common/Icon';

const Sidebar = ({ activeMenu, onMenuChange }) => {
  const navItems = [
    { name: 'dashboard', label: 'Ringkasan', icon: 'dashboard' },
    { name: 'kelola', label: 'Kelola Reaktor', icon: 'kelola' },
    { name: 'riwayat', label: 'Riwayat Data', icon: 'history' },
  ];

  return (
    <aside style={styles.sidebar}>
      <div>
        <div style={styles.brand}>
          <div style={styles.logo}>B</div>
          <div style={styles.brandText}>
            BioFlow
            <span style={styles.brandSub}>Monitoring Biogas</span>
          </div>
        </div>
        <nav>
          {navItems.map((item) => (
            <div
              key={item.name}
              onClick={() => onMenuChange(item.name)}
              style={{ 
                ...styles.navItem, 
                ...(activeMenu === item.name ? styles.navItemActive : {}) 
              }}
            >
              <Icon name={item.icon} />
              {item.label}
            </div>
          ))}
        </nav>
      </div>
      
      <div style={styles.sidebarFooter}>
        <Icon name="user" size={16} />
        <div>
          <span style={styles.operatorName}>Admin Operator</span>
          <span style={styles.operatorShift}>Shift Malam</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;