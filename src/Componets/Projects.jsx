import React from 'react'
import Capture from '../assets/Capture.png'

function Projects() {
  return (
    <div>
        <h3> My Works</h3>
        <h1> Projects</h1>
        <div id='containers'>
            <div className='projectall'>
                <a href="https://note-frontend-git-main-yetiabe9-arts-projects.vercel.app/"><img style={{width:"18rem",height:"18rem"}} src={Capture} alt=""  loading='lazy'/> </a>
             
            </div>
            
            <div className='projectall' >
                <h1>Note Application</h1>
                <ul>
                     
                    <li> Front end with React for a modern UI.</li>
                    <li>Back end with Node.js ,Express, and MongoDe for data management</li>
            
                </ul>
                 <div > 
                    <a href="https://note-frontend-git-main-yetiabe9-arts-projects.vercel.app/"><button> View Live</button></a>
                <a href="https://github.com/yetiabe9-art/Note-App"> <button>GitHub</button></a>  
            </div>
            </div>
            <div className='projectall'>
            <h3> Technologies</h3> 
               <ul>
                <li> React</li>
                <li> node.js</li>
                <li> MongoDe</li>
               </ul>
            </div>
        </div>
      
    </div>
  )
}

export default Projects
