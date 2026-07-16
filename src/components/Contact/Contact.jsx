import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import './Contact.css'
import location_icon from '../../assets/location_icon.svg'
import { FaInstagram, FaWhatsapp, FaTiktok, FaLinkedin, FaXTwitter } from 'react-icons/fa6'

const Contact = () => {
  const form = useRef()
  const [status, setStatus] = useState('')

  const sendEmail = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs.sendForm(
  'service_oir1wje',
  'template_qz1l32d',
  form.current,
  'rLPrjo9lxt2jazp3-'
)
    .then(() => {
      setStatus('success')
      form.current.reset()
    })
    .catch(() => {
      setStatus('error')
    })
  }

  return (
    <div className='contact'>
        <div className="contact--title">
        <h1>Get in Touch</h1>
        </div>
    
    <div className="contact-section">
        <div className="contact-left">
            <h1>let's talk</h1>
        <p>Have a project in mind or need help bringing your ideas to life? I'd love to hear from you. Whether it's web development, design, or virtual assistance support, reach out and let's discuss how I can help.</p>

        <div className="contact-detail">
            <img src={location_icon} alt=''/> <p>Lagos, Nigeria</p>
        </div>

        <div className="contact-map">
            <iframe
                title="Lagos, Nigeria location map"
                src="https://maps.google.com/maps?q=Lagos,Nigeria&z=10&output=embed"
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
            ></iframe>
        </div>

        <div className="contact-socials">
            <a href="https://www.instagram.com/thescripted_girl?igsh=MWYwcHYxNTA1OWZhMg==" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
            <a href="https://wa.me/2348109719036?text=Hi%20Nana%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20work%20with%20you" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
            <a href="https://www.tiktok.com/@a_lady_with_imaan?_r=1&_t=ZS-97rpFMZFJ6P" target="_blank" rel="noopener noreferrer"><FaTiktok /></a>
            <a href="https://www.linkedin.com/in/saheed-nana-243065389?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"><FaXTwitter /></a>
        </div>

        </div>

        <form ref={form} onSubmit={sendEmail} className="contact-right">
            <label htmlFor="name">Your Name</label>
            <input type="text" placeholder='Enter Your name' name='from_name' required/>

            <label htmlFor="email">Your Email</label>
            <input type="email" placeholder='Enter Your email' name='from_email' required/>

            <label htmlFor="message">Write your message here</label>
            <textarea placeholder='Enter Your message' name='message' required></textarea>
            <button type='submit' className="contact-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Submit now'}
            </button>

            {status === 'success' && <p style={{color: '#0ef'}}>Message sent successfully! I'll get back to you soon.</p>}
            {status === 'error' && <p style={{color: '#ff4d4d'}}>Something went wrong. Please try again or reach out via WhatsApp.</p>}
        </form>

        </div>

    </div>
  )
}

export default Contact