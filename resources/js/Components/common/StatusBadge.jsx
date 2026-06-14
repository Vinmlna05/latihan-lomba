// components/common/StatusBadge.jsx
import React from 'react';
import { styles, COLORS } from '../../styles/styles';

const StatusBadge = ({ status }) => {
  let bg = 'rgba(92, 105, 124, 0.1)';
  let color = COLORS.statusOffline;
  let text = 'OFFLINE';

  if (status.toUpperCase() === 'AKTIF') {
    bg = 'rgba(30, 185, 150, 0.1)';
    color = COLORS.statusAktif;
    text = 'AKTIF';
  } else if (status.toUpperCase() === 'PERAWATAN') {
    bg = 'rgba(255, 107, 53, 0.1)';
    color = COLORS.statusPerawatan;
    text = 'PERAWATAN';
  }

  return (
    <span style={{ ...styles.badge, backgroundColor: bg, color: color }}>
      <div style={{ ...styles.badgeDot, backgroundColor: color }}></div>
      {text}
    </span>
  );
};

export default StatusBadge;