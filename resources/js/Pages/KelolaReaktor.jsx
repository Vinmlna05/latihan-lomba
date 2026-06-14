// pages/KelolaReaktor.jsx
import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import ReaktorForm from '../components/reaktor/ReaktorForm';
import ReaktorTable from '../components/reaktor/ReaktorTable';
import { styles } from '../styles/styles';

const KelolaReaktor = ({ onMenuChange }) => {
  // Data State untuk simulasi tabel
  const [reaktors, setReaktors] = useState([
    { id: 'R-001', nama: 'Reaktor Alfa Utama', lokasi: 'Zona Utara, Blok A', status: 'AKTIF' },
    { id: 'R-002', nama: 'Reaktor Beta Sub', lokasi: 'Zona Timur, Blok C', status: 'PERAWATAN' },
    { id: 'R-003', nama: 'Reaktor Gamma', lokasi: 'Zona Selatan, Blok B', status: 'AKTIF' },
    { id: 'R-004', nama: 'Reaktor Delta-T', lokasi: 'Zona Barat, Blok D', status: 'OFFLINE' },
  ]);

  // Form State
  const [namaInput, setNamaInput] = useState('');
  const [lokasiInput, setLokasiInput] = useState('');
  const [statusInput, setStatusInput] = useState('AKTIF');

  // Aksi submit form tambah reaktor
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!namaInput || !lokasiInput) {
      alert('Mohon isi semua field!');
      return;
    }

    const nextId = `R-00${reaktors.length + 1}`;
    const newReaktor = {
      id: nextId,
      nama: namaInput,
      lokasi: lokasiInput,
      status: statusInput,
    };

    setReaktors([...reaktors, newReaktor]);
    setNamaInput('');
    setLokasiInput('');
    setStatusInput('AKTIF');
    
    alert(`Reaktor ${namaInput} berhasil ditambahkan!`);
  };

  return (
    <MainLayout 
      activeMenu="kelola" 
      onMenuChange={onMenuChange}
      pageTitle="Kelola Reaktor"
    >
      <div style={styles.dashboardIntro}>
        <h2 style={styles.mainHeading}>Kelola Reaktor Biogas</h2>
        <p style={styles.subHeading}>
          Tambahkan reaktor baru atau kelola daftar reaktor yang sudah ada
        </p>
      </div>
      
      <div style={styles.contentGrid}>
        <ReaktorForm 
          namaInput={namaInput}
          setNamaInput={setNamaInput}
          lokasiInput={lokasiInput}
          setLokasiInput={setLokasiInput}
          statusInput={statusInput}
          setStatusInput={setStatusInput}
          handleSubmit={handleSubmit}
        />
        
        <ReaktorTable reaktors={reaktors} />
      </div>
    </MainLayout>
  );
};

export default KelolaReaktor;