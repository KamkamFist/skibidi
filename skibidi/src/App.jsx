import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FolderPlikow from './folder'
import FileExplorer from './FileExplorer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <FileExplorer />
    </div>
    </>
  )
}

export default App
