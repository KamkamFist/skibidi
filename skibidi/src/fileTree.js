const fileTree = {
  name: 'root',
  type: 'folder',
  children: [
    {
      name: 'src',
      type: 'folder',
      children: [
        {
          name: 'App.js',
          type: 'file',
          size: '2.4KB',
          fileType: 'JavaScript File',
        },
        {
          name: 'index.js',
          type: 'file',
          size: '1.8KB',
          fileType: 'JavaScript File',
        },
      ],
    },
    {
      name: 'public',
      type: 'folder',
      children: [
        {
          name: 'index.html',
          type: 'file',
          size: '1.2KB',
          fileType: 'HTML File',
        },
      ],
    },
    {
      name: 'package.json',
      type: 'file',
      size: '0.5KB',
      fileType: 'JSON File',
    },
  ],
};

export default fileTree