import React from 'react';

const DetailsPanel = ({ file }) => {
  if (!file) {
    return <div style={{ padding: 20 }}>Kliknij na plik, aby zobaczyć szczegóły.</div>;
  }

  return (
    <div style={{
      padding: 20,
      borderLeft: '1px solid #ccc',
      background: '#f9f9f9',
      minWidth: '250px'
    }}>
      <h3>Szczegóły pliku</h3>
      <p><strong>Nazwa:</strong> {file.name}</p>
      <p><strong>Typ:</strong> {file.fileType}</p>
      <p><strong>Rozmiar:</strong> {file.size}</p>
    </div>
  );
};

export default DetailsPanel;
