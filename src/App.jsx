import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ProductDisplay from "./components/ProductDisplay"

function App() {
  // const [count, setCount] = useState(0)

  return (
  <BrowserRouter>
        <Routes>
          <Route path="/products" element={<ProductDisplay/>} />
          {/* <Route path={reactLogo} element={} />
          <Route path={viteLogo} element={} /> */}
        </Routes>
       
      </BrowserRouter>
  )
}

export default App
