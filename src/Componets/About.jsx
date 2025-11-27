import React from 'react'
import Myphoto  from '../assets/Myphoto.jpg'
import yeti from '../assets/yeti.jpg'
import Photod from '../assets/Photod.jpg'

function About() {
  return (
    <div id='ab'>
      <p>Introduction</p><h3> About me</h3>
       <div id='about'>
        <div id='part'>
      <img id='apic' style={{ maxWidth :"350px" ,height:"400px",borderRadius:"0.25rem",borderWidth:"1px"}} src={Myphoto} alt="" />
     </div>
     <div style={{ padding:"1rem"}} id='part2'> 

    
      <p className='text-1'> Hello! I'm Yetmwork , a passionate Full Stack Developer with expertise in modern web technologies. With a strong foundation in both frontend and backend development, I build scalable, user-centered applications that solve real-world problems.
        <br /> <br /> 

My approach combines technical excellence with creative problem-solving to deliver solutions that exceed expectations. I thrive in collaborative environments and am constantly expanding my knowledge to stay at the forefront of web development. </p>

<div id='listc'>
       <p className='listall'>Communication </p>
        <p className='listall'> Critical Thinking</p>
        <p className='listall'>Problem Solving</p>
        <p className='listall'> team Collaboration</p>
</div>

<div id='education'> 
    <h3> My Education and certificates</h3>
    <div id='conte'>
     <div className='conteall'> 
      <img style={{width:"200px",height:"100px"}} src={Photod} alt="" /> 
        <h3> Bachelor of Electrical <br />and computer Engineering (Computer Steam)</h3>
        <p>Debre Berhan University</p>
        <p> July 18, 2023</p>
         
    </div>
    <div className='conteall'> 
      <a href="">
        <img style={{width:"200px",height:"100px"}} src={yeti} alt="" /> 
        </a> 
        <h3> Full Stack Development (MERN)</h3>
        <p>Qemer Technology ,Addis Ababa</p>
        <p> May 2024 - november 2025</p>    
    </div>
     <div className='conteall'> 
        <h3> Data Analist </h3>
        <p>udacity ,Addis Ababa</p>
        <p> May 2024 - november 2024</p>
         
    </div>
    </div>
     </div>
   
</div>

</div>
    </div>
  )
}

export default About
