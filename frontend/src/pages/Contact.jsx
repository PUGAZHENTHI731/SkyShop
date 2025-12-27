import React, { useState } from 'react';

const Contact = () => {
     const [submitted, setSubmitted] = useState(false);

     const handleSubmit = (e) => {
          e.preventDefault();
          setSubmitted(true);
     };

     if (submitted) {
          return (
               <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                    <h2>Thank You!</h2>
                    <p>Your message has been sent. We will get back to you shortly.</p>
                    <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another Message</button>
               </div>
          );
     }

     return (
          <div className="container" style={{ padding: '4rem 0', maxWidth: '600px' }}>
               <div className="card">
                    <h2 style={{ marginBottom: '1.5rem', borderBottom: '2px solid var(--secondary-color)', display: 'inline-block' }}>Contact Us</h2>
                    <p style={{ marginBottom: '1.5rem', color: '#666' }}>Have questions? Fill out the form below and we'll help you out.</p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
                              <input type="text" required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
                              <input type="email" required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} />
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Subject</label>
                              <select style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}>
                                   <option>General Inquiry</option>
                                   <option>Order Support</option>
                                   <option>Product Question</option>
                              </select>
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Message</label>
                              <textarea rows="5" required style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}></textarea>
                         </div>
                         <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
               </div>
          </div>
     );
};

export default Contact;
