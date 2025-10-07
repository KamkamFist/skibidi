// Folder.jsx
import React, { useState } from 'react';
import File from './file';

const Folder = ({ node, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(prev => !prev);

  return (
    <div style={{ marginLeft: 20 }}>
      <div
        style={{ cursor: 'pointer', fontWeight: 'bold' }}
        onClick={toggle}
      >
        {isOpen ? '🔽' : '▶️'} 📁 {node.name}
      </div>

      {isOpen && node.children && (
        <div>
          {node.children.map((child, index) =>
            child.type === 'folder' ? (
              <Folder key={index} node={child} onSelect={onSelect} />
            ) : (
              <File key={index} node={child} onSelect={onSelect} />
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Folder;


