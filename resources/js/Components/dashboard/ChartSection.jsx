// components/dashboard/ChartSection.jsx
import React, { useState } from 'react';
import { styles } from '../../styles/styles';

const ChartSection = () => {
  const [activeFilter, setActiveFilter] = useState('7D');
  const filters = ['24H', '7D', '30D'];
  const xAxis = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  return (
    <section style={styles.chartContainer}>
      <div style={styles.chartHeader}>
        <h3 style={styles.chartTitle}>Tren Produksi Biogas</h3>
        <div style={styles.timeFilters}>
          {filters.map((filter) => (
            <button
              key={filter}
              style={{ 
                ...styles.timeFilterBtn, 
                ...(activeFilter === filter ? styles.timeFilterBtnActive : {}) 
              }}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      
      <div style={styles.chartPlaceholder}>
        <svg width="100%" height="200" viewBox="0 0 1000 200">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1eb996" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1eb996" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          <path
            d="M0,150 Q100,140 180,160 T350,140 T520,130 T690,110 T860,115 T1000,90 L1000,200 L0,200 Z"
            fill="url(#chartGradient)"
            stroke="none"
          />
          <path
            d="M0,150 Q100,140 180,160 T350,140 T520,130 T690,110 T860,115 T1000,90"
            stroke="#1eb996"
            strokeWidth="2"
            fill="none"
          />
          
          <circle cx="210" cy="155" r="3" fill="#ffffff" stroke="#1eb996" strokeWidth="1"/>
          <circle cx="430" cy="138" r="3" fill="#ffffff" stroke="#1eb996" strokeWidth="1"/>
          <circle cx="650" cy="115" r="3" fill="#ffffff" stroke="#1eb996" strokeWidth="1"/>
          <circle cx="870" cy="112" r="3" fill="#ffffff" stroke="#1eb996" strokeWidth="1"/>
        </svg>
        
        <div style={styles.xAxis}>
          {xAxis.map((day) => (
            <span key={day} style={styles.xTick}>{day}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChartSection;