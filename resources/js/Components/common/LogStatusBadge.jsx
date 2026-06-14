// components/common/LogStatusBadge.jsx
import React from 'react';
import { styles, COLORS } from '../../styles/styles';

const LogStatusBadge = ({ status }) => {
  let bg = 'rgba(92, 105, 124, 0.1)';
  let color = COLORS.statusOffline;
  let text = 'OFFLINE';

  if (status === 'STABIL') {
    bg = 'rgba(30, 185, 150, 0.1)';
    color = COLORS.statusStabil;
    text = 'STABIL';
  } else if (status === 'PERINGATAN') {
    bg = 'rgba(255, 107, 53, 0.1)';
    color = COLORS.statusPeringatan;
    text = 'PERINGATAN';
  }

  return (
    <span style={{ ...styles.badge, backgroundColor: bg, color: color }}>
      <div style={{ ...styles.badgeDot, backgroundColor: color }}></div>
      {text}
    </span>
  );
};

export default LogStatusBadge;