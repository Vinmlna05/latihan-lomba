// components/common/DataCard.jsx
import React from 'react';
import { styles } from '../../styles/styles';
import Icon from './Icon';

const DataCard = ({ label, icon, value, unit, statusLabel, statusColor }) => {
  const dynamicStatusBadgeStyle = {
    ...styles.statusBadge,
    color: statusColor === 'warning' ? '#ff6b35' : styles.statusBadge.color,
    backgroundColor: statusColor === 'warning' ? 'rgba(255, 107, 53, 0.1)' : styles.statusBadge.backgroundColor,
  };
  
  const dynamicStatusDotStyle = {
    ...styles.statusDot,
    backgroundColor: statusColor === 'warning' ? '#ff6b35' : styles.statusDot.backgroundColor,
  };
  
  const dynamicCardStyle = {
    ...styles.card,
    border: statusColor === 'warning' ? '1px solid #7c3116' : styles.card.border,
  };

  return (
    <div style={dynamicCardStyle}>
      <div style={styles.cardHeader}>
        <span style={styles.cardLabel}>{label}</span>
        <Icon name={icon} style={styles.cardIcon} />
      </div>
      <div style={styles.cardValueGroup}>
        <span style={styles.cardValue}>{value}</span>
        <span style={styles.cardUnit}>{unit}</span>
      </div>
      {statusLabel && (
        <div style={dynamicStatusBadgeStyle}>
          <div style={dynamicStatusDotStyle}></div>
          {statusLabel}
        </div>
      )}
    </div>
  );
};

export default DataCard;