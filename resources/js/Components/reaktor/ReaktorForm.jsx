// components/reaktor/ReaktorForm.jsx
import React from 'react';
import { styles } from '../../styles/styles';
import Icon from '../common/Icon';

const ReaktorForm = ({ 
  namaInput, 
  setNamaInput, 
  lokasiInput, 
  setLokasiInput, 
  statusInput, 
  setStatusInput, 
  handleSubmit,
  isEditing = false,
  onCancelEdit
}) => {
  return (
    <div style={styles.card}>
      <div style={styles.cardTitleGroup}>
        <Icon name={isEditing ? 'edit' : 'plus'} size={20} />
        <span>{isEditing ? 'Ubah Data Reaktor' : 'Tambah Reaktor Baru'}</span>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>NAMA REAKTOR</label>
          <input 
            type="text" 
            style={styles.input} 
            placeholder="Contoh: Reaktor Alfa Utama"
            value={namaInput}
            onChange={(e) => setNamaInput(e.target.value)}
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>LOKASI</label>
          <input 
            type="text" 
            style={styles.input} 
            placeholder="Contoh: Zona Utara, Blok A"
            value={lokasiInput}
            onChange={(e) => setLokasiInput(e.target.value)}
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>{isEditing ? 'STATUS REAKTOR' : 'STATUS AWAL'}</label>
          <div style={styles.selectWrapper}>
            <select 
              style={styles.select} 
              value={statusInput}
              onChange={(e) => setStatusInput(e.target.value)}
            >
              <option value="AKTIF">AKTIF</option>
              <option value="PERAWATAN">PERAWATAN</option>
              <option value="OFFLINE">OFFLINE</option>
            </select>
            <div style={styles.selectArrow}>▼</div>
          </div>
        </div>
        
        {isEditing ? (
          <div style={{ display: 'flex', gap: '12px', marginTop: '2rem' }}>
            <button 
              type="button" 
              onClick={onCancelEdit} 
              style={{ ...styles.btnSubmit, backgroundColor: '#5c697c', color: '#fff', marginTop: 0, flex: 1 }}
            >
              Batal
            </button>
            <button 
              type="submit" 
              style={{ ...styles.btnSubmit, marginTop: 0, flex: 1.5 }}
            >
              <Icon name="save" size={18} />
              Perbarui
            </button>
          </div>
        ) : (
          <button type="submit" style={styles.btnSubmit}>
            <Icon name="save" size={18} />
            Simpan Reaktor
          </button>
        )}
      </form>
    </div>
  );
};

export default ReaktorForm;