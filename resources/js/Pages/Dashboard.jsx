// pages/Dashboard.jsx
import React from 'react';
import MainLayout from '../layouts/MainLayout';
import DataCard from '../components/common/DataCard';
import ChartSection from '../components/dashboard/ChartSection';
import { styles } from '../styles/styles';

const Dashboard = ({ onMenuChange }) => {
  const cardData = [
    { 
      label: 'KADAR METANA (%)', 
      icon: 'flask', 
      value: '64.2', 
      unit: '%', 
      statusLabel: 'Optimal', 
      statusColor: 'success' 
    },
    { 
      label: 'TEKANAN REAKTOR', 
      icon: 'dial', 
      value: '1.2', 
      unit: 'Bar', 
      statusLabel: 'Stabil', 
      statusColor: 'success' 
    },
    { 
      label: 'SUHU REAKTOR', 
      icon: 'temp', 
      value: '42', 
      unit: '°C', 
      statusLabel: 'Peringatan', 
      statusColor: 'warning' 
    },
  ];

  return (
    <MainLayout 
      activeMenu="dashboard" 
      onMenuChange={onMenuChange}
      pageTitle="Ringkasan Dashboard"
    >
      <div style={styles.dashboardIntro}>
        <h2 style={styles.mainHeading}>Selamat Datang di BioFlow</h2>
        <p style={styles.subHeading}>
          Pantau dan kelola reaktor biogas Anda secara real-time
        </p>
      </div>
      
      <section style={styles.cardGrid}>
        {cardData.map((data, index) => (
          <DataCard key={index} {...data} />
        ))}
      </section>
      
      <ChartSection />
    </MainLayout>
  );
};

export default Dashboard;