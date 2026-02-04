import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LikeComponent from './components/LikeComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LikeComponent/>
    </>
  )
}

export default App
