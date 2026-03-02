import { useState } from 'react'
import './App.css'

import Nav from './pages/Nav'
import Hero from './pages/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Nav/>
     <Hero/>
    </>
  )
}

export default App
