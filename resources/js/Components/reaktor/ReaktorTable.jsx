// components/reaktor/ReaktorTable.jsx
import React, { useState } from 'react';
import { styles } from '../../styles/styles';
import StatusBadge from '../common/StatusBadge';
import Icon from '../common/Icon';

const ReaktorTable = ({ reaktors, onDelete, onEdit }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = reaktors.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(reaktors.length / itemsPerPage);

  return (
    <div>
      <div style={styles.tableWrapper}>
        <div style={styles.tableHeaderSection}>
          <div style={styles.cardTitleGroup}>
            <Icon name="filter" size={20} />
            <span>Daftar Reaktor</span>
          </div>
          <span style={{ fontSize: '12px', color: styles.textId.color }}>
            Total {reaktors.length} unit
          </span>
        </div>
        
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID REAKTOR</th>
              <th style={styles.th}>NAMA</th>
              <th style={styles.th}>LOKASI</th>
              <th style={styles.th}>STATUS</th>
              <th style={{ ...styles.th, textAlign: 'center' }}>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((reaktor, idx) => (
              <tr key={idx}>
                <td style={styles.td}>
                  <span style={styles.textId}>{reaktor.id}</span>
                </td>
                <td style={styles.td}>{reaktor.nama}</td>
                <td style={styles.td}>{reaktor.lokasi}</td>
                <td style={styles.td}>
                  <StatusBadge status={reaktor.status} />
                </td>
                <td style={{ ...styles.td, textAlign: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
                    <button 
                      onClick={() => onEdit(reaktor)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#1eb996',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        borderRadius: '6px',
                        transition: 'background-color 0.2s',
                      }}
                      title="Ubah Reaktor"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(30, 185, 150, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <Icon name="edit" size={16} />
                    </button>
                    <button 
                      onClick={() => onDelete(reaktor.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ff6b35',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '6px',
                        borderRadius: '6px',
                        transition: 'background-color 0.2s',
                      }}
                      title="Hapus Reaktor"
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 107, 53, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div style={styles.tableFooter}>
          <span>Menampilkan {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, reaktors.length)} dari {reaktors.length}</span>
          <div style={styles.pagination}>
            <button 
              style={styles.pageBtn} 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              ←
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button 
                key={i}
                style={{ ...styles.pageBtn, ...(currentPage === i + 1 ? { backgroundColor: styles.primary, color: '#fff' } : {}) }}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button 
              style={styles.pageBtn} 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReaktorTable;