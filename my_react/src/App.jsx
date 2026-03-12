
import './App.css'
import Home from './Home'
import About from './About'
import Ola from './ola'
import { Routes, Route, Link } from 'react-router-dom'


function App() {


  return (
    <>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/ola" element={<Ola />} />
      </Routes>


    </>
  )
}

export default App
