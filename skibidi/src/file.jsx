import React from 'react';

const File = ({ node, onSelect }) => {
  return (
    <div
      style={{ marginLeft: 20, cursor: 'pointer' }}
      onClick={() => onSelect(node)}
    >
      📄 {node.name}
    </div>
  );
};

export default File;
