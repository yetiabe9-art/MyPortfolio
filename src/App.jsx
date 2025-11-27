import React from 'react'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Navbar from './Componets/Navbar'
import Home from './Componets/Home'
import About from './Componets/About'
import './App.css'
import Services from './Componets/Services'
import Myskills from './Componets/Myskills'
import Projects from './Componets/Projects'
import Contact from './Componets/Contact'
import Footer from './Componets/Footer'



function App() {
  return (
    <div>
    
    <Home/>
    <About/>
    <Services/>
    <Myskills/>
    <Projects/>
    <Contact/>
     <Footer/>

     

    </div>
  )
}

export default App
