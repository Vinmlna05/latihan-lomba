// pages/KelolaReaktor.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MainLayout from '../Layouts/MainLayout';
import ReaktorForm from '../Components/reaktor/ReaktorForm';
import ReaktorTable from '../Components/reaktor/ReaktorTable';
import { styles } from '../styles/styles';

const KelolaReaktor = ({ onMenuChange }) => {
  // Data State dari PostgreSQL
  const [reaktors, setReaktors] = useState([]);
  const [editingReactor, setEditingReactor] = useState(null);

  // Form State
  const [namaInput, setNamaInput] = useState('');
  const [lokasiInput, setLokasiInput] = useState('');
  const [statusInput, setStatusInput] = useState('AKTIF');

  // Fetch data dari database
  const fetchReaktors = async () => {
    try {
      const response = await axios.get('/api/reactors');
      setReaktors(response.data);
    } catch (error) {
      console.error('Gagal mengambil data reaktor:', error);
    }
  };

  useEffect(() => {
    fetchReaktors();
  }, []);

  // Aksi submit form (Tambah / Edit Reaktor)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!namaInput || !lokasiInput) {
      alert('Mohon isi semua field!');
      return;
    }

    try {
      if (editingReactor) {
        // Mode Edit (PUT)
        await axios.put(`/api/reactors/${editingReactor.id}`, {
          nama: namaInput,
          lokasi: lokasiInput,
          status: statusInput,
        });

        alert(`Reaktor ${namaInput} berhasil diperbarui!`);
        setEditingReactor(null);
      } else {
        // Mode Tambah (POST)
        await axios.post('/api/reactors', {
          nama: namaInput,
          lokasi: lokasiInput,
          status: statusInput,
        });

        alert(`Reaktor ${namaInput} berhasil ditambahkan!`);
      }

      setNamaInput('');
      setLokasiInput('');
      setStatusInput('AKTIF');
      fetchReaktors();
    } catch (error) {
      console.error('Gagal menyimpan data reaktor:', error);
      alert('Gagal menyimpan data reaktor!');
    }
  };

  // Memicu pengisian form untuk mode edit
  const handleEdit = (reaktor) => {
    setEditingReactor(reaktor);
    setNamaInput(reaktor.nama);
    setLokasiInput(reaktor.lokasi);
    setStatusInput(reaktor.status);
  };

  // Membatalkan mode edit
  const handleCancelEdit = () => {
    setEditingReactor(null);
    setNamaInput('');
    setLokasiInput('');
    setStatusInput('AKTIF');
  };

  // Aksi hapus reaktor
  const handleDelete = async (id) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus reaktor ${id}?`)) {
      return;
    }

    try {
      await axios.delete(`/api/reactors/${id}`);
      if (editingReactor && editingReactor.id === id) {
        handleCancelEdit();
      }
      fetchReaktors();
    } catch (error) {
      console.error('Gagal menghapus reaktor:', error);
      alert('Gagal menghapus reaktor!');
    }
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
          isEditing={!!editingReactor}
          onCancelEdit={handleCancelEdit}
        />
        
        <ReaktorTable 
          reaktors={reaktors} 
          onDelete={handleDelete} 
          onEdit={handleEdit}
        />
      </div>
    </MainLayout>
  );
};

export default KelolaReaktor;