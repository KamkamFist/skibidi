
import React, { useState } from 'react';
import fileTree from './fileTree.js';
import Folder from './folder.jsx';
import DetailsPanel from './DetailsPanel.jsx';

const FileExplorer = () => {
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSelectFile = (file) => {
    setSelectedFile(file);
  };

  return (
    <div style={{ display: 'flex', border: '1px solid #ccc', borderRadius: 4 }}>
      <div style={{ flex: 1, padding: 20 }}>
        <h2>📁 Eksplorator plików</h2>
        <Folder node={fileTree} onSelect={handleSelectFile} />
      </div>

      <DetailsPanel file={selectedFile} />
    </div>
  );
};

export default FileExplorer;
