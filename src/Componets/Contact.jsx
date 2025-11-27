import React from 'react'

function Contact() {
  return (
    <div id='contact'>
      <div id='containerc'>

      
        <p> connet with me</p>
        <h1> Get in Touch</h1>
        <p> i'd love to hear from you ! if you have any questions, comments or feedback , please fill out the form below</p>
      
      <div id='fo'>
        <form action="https://formspree.io/f/xqavpywl" method='POST'>
        <label htmlFor=""></label>
        <input  type="text" name='name' placeholder='Enter your name ' />
        <label htmlFor=""></label>
        <input  type="text" name='email'  placeholder='Enter your Email'/>
        <textarea  name='message' placeholder='Enter your Message'></textarea>
        <button > Submit now</button>
      </form>
      <div id='reach'>
        Let’s Build, Learn, and Grow Together 🌱
Whether it's a meaningful collaboration, a tech idea, or just a friendly connection , I'm open! Let’s connect and create something impactful.
<div> 
  <button> Reach Out Now</button>
</div>
    
      </div>

      </div>
      </div>
      
    </div>
  )
}

export default Contact
