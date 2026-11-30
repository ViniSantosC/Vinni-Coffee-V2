import { Route, Routes } from 'react-router-dom'
import Exep from './pages/Exep'

import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Exep/>} />
      </Routes>
    </>
  )
}

export default App
