import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import OrderManagement from "./OrderManagement"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <OrderManagement></OrderManagement>
    </>
  )
}

export default App
