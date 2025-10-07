import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FolderPlikow from './folder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <FolderPlikow />
    </>
  )
}

export default App
