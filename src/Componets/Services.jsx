import React from 'react'

function Services() {
  return (
    <div id='ser'>
       <p> WHAT I OFFER</p>
       <h1>My Services</h1>
       <div id='conts'>
               <div className='contsall'>
            <h3> Front End</h3>
            <p> I build modern, responsive, and user-friendly interfaces using React, HTML, CSS, and JavaScript. I focus on clean design, smooth interactions, and fast performance.
            </p>
        </div>
        <div className='contsall'>
            <h3> Back End</h3>
            <p> I create secure and scalable server-side applications using Node.js, Express, and MongoDB. I handle APIs, authentication, databases, </p>
        </div>
        <div className='contsall'>
            <h3> Responsive Web Design</h3>
            <p>I create websites that look great and work smoothly on all devices mobile, tablet, and desktop. Every layout adjusts automatically for the best user experience, no matter the screen size.  </p>
        </div>

        <div className='contsall'>
            <h3> API Development </h3>
            <p>Skilled in building RESTful APIs and integrating third-party services for full-stack projects. </p>
        </div>
        <div className='contsall'>
            <h3> Web Development</h3>
            <p>Capable of managing both front-end and back-end development simultaneously for efficient delivery </p>
        </div>

       </div>
    </div>
  )
}

export default Services
