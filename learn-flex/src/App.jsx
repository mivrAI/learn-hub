import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'
import Landing from './components/Landing'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <NavBar/>
    <Landing/>
    <Footer/>
    </>
  )
}

export default App
