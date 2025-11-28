import React from 'react'
import Myphoto from '../assets/Myphoto.jpg'
import Code from '../assets/Code.jpg'
import Capture from '../assets/Capture.JPG'

function Home() {
  return (
    <div>
      <div>
       <img id='codepicture' src={Code}  alt="" loading='lazy'/>
      </div>
        <div id='container'>      
      <img id='picture' src= {Myphoto} alt="" loading='lazy' />
        
      <h2>Hi, I'm Yetmwork </h2>
      <div>
        <p> I'm A full stack Developer  </p>
        <p> React,Node.js,Express,MongoDB,and more </p>
        <p> My focous is on building scalable digital products that provide real impact</p>
      </div>
      <div> 
        <a href="#contact"> <button>Contact Me</button></a>
        {/* <a href="/Yetimwork cv.pdf" download className='downloadbutton '> <button>Download Resume</button> </a> */}
      
      </div>
        </div>
      
     
    </div>
  )
}

export default Home
