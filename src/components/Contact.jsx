import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // === REPLACE THESE WITH YOUR ACTUAL VALUES ===
    const serviceID = 'service_fe5t2o6';        // From Email Services
    const templateID = 'template_oms83ua';      // From Email Templates
    const userID = 'WkpSexO7J3fPkNJ3S';              // From API Keys

    // Get current date and time
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    // Prepare all template variables
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      date: date,
      time: time,
      to_email: 'feranmirashford51@gmail.com',    // Your receiving email
      to_phone: '+234 7086400013',               // Your phone number for reference
      
      // Optional additional variables you can use in template:
      subject: `New message from ${formData.name}`,
      website: 'Your Portfolio Website',
      ip_address: '{{ip}}', // EmailJS automatically provides this
      user_agent: '{{user_agent}}' // EmailJS automatically provides this
    };

    emailjs.send(serviceID, templateID, templateParams, userID)
    .then((result) => {
      console.log('Email sent successfully:', result.text);
      alert('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      console.error('Error sending email:', error);
      alert('Sorry, there was an error sending your message. Please try again or email me directly.');
    })
    .finally(() => {
      setIsLoading(false);
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>I'm always interested in new opportunities and exciting projects.</p>
            <div className="contact-details">
              <p>📧 feranmirashford51@gmail.com</p>
              <p>📱 +234 708 6400 013</p>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={isLoading}
            ></textarea>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;