import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
     const [submitted, setSubmitted] = useState(false);

     const handleSubmit = (e) => {
          e.preventDefault();
          setSubmitted(true);
     };

     if (submitted) {
          return (
               <div className="container contact-success-container">
                    <h2>Thank You!</h2>
                    <p>Your message has been sent. We will get back to you shortly.</p>
                    <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another Message</button>
               </div>
          );
     }

     return (
          <div className="container contact-container">
               <div className="card">
                    <h2 className="contact-title">Contact Us</h2>
                    <p className="contact-description">Have questions? Fill out the form below and we'll help you out.</p>

                    <form onSubmit={handleSubmit} className="contact-form">
                         <div className="contact-input-group">
                              <label className="contact-label">Name</label>
                              <input type="text" required className="contact-input" />
                         </div>
                         <div className="contact-input-group">
                              <label className="contact-label">Email</label>
                              <input type="email" required className="contact-input" />
                         </div>
                         <div className="contact-input-group">
                              <label className="contact-label">Subject</label>
                              <select className="contact-select">
                                   <option>General Inquiry</option>
                                   <option>Order Support</option>
                                   <option>Product Question</option>
                              </select>
                         </div>
                         <div className="contact-input-group">
                              <label className="contact-label">Message</label>
                              <textarea rows="5" required className="contact-textarea"></textarea>
                         </div>
                         <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
               </div>
          </div>
     );
};

export default Contact;
