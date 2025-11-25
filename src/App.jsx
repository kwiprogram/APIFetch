import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './components/Home'
import Footer from './components/Footer'
import { ProductPrivider } from './Context/ProductContext'

const App = () => {
  return (
    < >
      <BrowserRouter>
        <ProductPrivider>
          <Header/>
          <Routes>
            <Route path='/' element={<Home/>}/>
          </Routes>
          <Footer/>
        </ProductPrivider>
        </BrowserRouter>
    </>
  )
}

export default App