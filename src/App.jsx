import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Amni from './Amni'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Amni></Amni>
    </>
  )
}

export default App
