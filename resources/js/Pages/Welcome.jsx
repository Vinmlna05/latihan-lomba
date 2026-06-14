// pages/Welcome.jsx
import React from 'react';

const Welcome = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: '#0c101b',
      color: '#ffffff'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#1eb996' }}>Selamat Datang di BioFlow</h1>
        <p>Sistem Monitoring Biogas</p>
      </div>
    </div>
  );
};

export default Welcome;