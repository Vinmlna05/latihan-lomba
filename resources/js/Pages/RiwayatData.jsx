// pages/RiwayatData.jsx
import React, { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import LogStatusBadge from '../components/common/LogStatusBadge';
import Icon from '../components/common/Icon';
import { styles, COLORS } from '../styles/styles';

const RiwayatData = ({ onMenuChange }) => {
  // Simulasi data log sesuai gambar tabel
  const [logData, setLogData] = useState([
    { waktu: '2023-10-27 14:30:05', idReaktor: 'RX-Alpha-01', metana: '65.4', tekanan: '1.24', status: 'STABIL' },
    { waktu: '2023-10-27 14:25:00', idReaktor: 'RX-Beta-02', metana: '58.2', tekanan: '1.85', status: 'PERINGATAN' },
    { waktu: '2023-10-27 14:20:12', idReaktor: 'RX-Gamma-03', metana: '--', tekanan: '--', status: 'OFFLINE' },
    { waktu: '2023-10-27 14:15:00', idReaktor: 'RX-Alpha-01', metana: '64.9', tekanan: '1.22', status: 'STABIL' },
    { waktu: '2023-10-27 14:10:05', idReaktor: 'RX-Beta-02', metana: '60.1', tekanan: '1.60', status: 'STABIL' },
    { waktu: '2023-10-27 14:05:00', idReaktor: 'RX-Alpha-01', metana: '65.0', tekanan: '1.21', status: 'STABIL' },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalItems = 1240;
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = logData.slice(indexOfFirstItem, indexOfLastItem);

  const handleExportCSV = () => {
    // Simulasi export CSV
    alert('Fitur ekspor CSV akan segera hadir');
  };

  const handleFilter = () => {
    alert('Fitur filter akan segera hadir');
  };

  return (
    <MainLayout 
      activeMenu="riwayat" 
      onMenuChange={onMenuChange}
      pageTitle="Riwayat Data"
    >
      {/* TITLE & HEADER ACTIONS */}
      <div style={styles.introSection}>
        <div>
          <h1 style={styles.mainHeading}>Log Perekaman Sensor</h1>
          <p style={styles.subHeading}>
            Menampilkan riwayat telemetri dari semua reaktor aktif. Data diperbarui secara real-time.
          </p>
        </div>
        <div style={styles.actionButtons}>
          <button style={styles.btnSecondary} onClick={handleExportCSV}>
            <Icon name="download" size={14} /> Ekspor CSV
          </button>
          <button style={styles.btnSecondary} onClick={handleFilter}>
            <Icon name="filter" size={14} /> Filter
          </button>
        </div>
      </div>

      {/* LOG TABLE */}
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>WAKTU</th>
              <th style={styles.th}>ID REAKTOR</th>
              <th style={styles.th}>METANA (%)</th>
              <th style={styles.th}>TEKANAN (BAR)</th>
              <th style={styles.th}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((log, index) => {
              let cellColorStyle = {};
              if (log.status === 'STABIL' && log.metana !== '--') {
                cellColorStyle = { color: COLORS.textStabil };
              }
              if (log.status === 'PERINGATAN') {
                cellColorStyle = { color: COLORS.textPeringatan };
              }

              return (
                <tr key={index}>
                  <td style={styles.td}>{log.waktu}</td>
                  <td style={{ ...styles.td, ...styles.textHighlight, color: COLORS.textWhite }}>
                    {log.idReaktor}
                  </td>
                  <td style={{ ...styles.td, ...styles.textHighlight, ...cellColorStyle }}>
                    {log.metana}
                  </td>
                  <td style={{ ...styles.td, ...styles.textHighlight, ...cellColorStyle }}>
                    {log.tekanan}
                  </td>
                  <td style={styles.td}>
                    <LogStatusBadge status={log.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* TABLE FOOTER & PAGINATION */}
        <div style={styles.tableFooter}>
          <span>
            Menampilkan {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalItems)} dari {totalItems} log
          </span>
          <div style={styles.pagination}>
            <button 
              style={styles.pageBtn} 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              ‹
            </button>
            <button style={{ ...styles.pageNumber, ...styles.pageNumberActive }}>1</button>
            <button style={styles.pageNumber}>2</button>
            <button style={styles.pageNumber}>3</button>
            <span style={{ color: COLORS.textMuted, margin: '0 4px' }}>...</span>
            <button 
              style={styles.pageBtn}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default RiwayatData;