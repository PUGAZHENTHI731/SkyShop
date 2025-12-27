import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          password: '',
          confirmPassword: ''
     });
     const [file, setFile] = useState(null);
     const [imagePreview, setImagePreview] = useState(null);
     const [error, setError] = useState('');
     const { register } = useAuth();
     const navigate = useNavigate();

     const handleChange = (e) => {
          setFormData({ ...formData, [e.target.name]: e.target.value });
     };

     const handleImageChange = (e) => {
          const selectedFile = e.target.files[0];
          if (selectedFile) {
               setFile(selectedFile);
               setImagePreview(URL.createObjectURL(selectedFile));
          }
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          if (formData.password !== formData.confirmPassword) {
               return setError('Passwords do not match');
          }

          try {
               setError('');

               // Create FormData for file upload
               const data = new FormData();
               data.append('name', formData.name);
               data.append('email', formData.email);
               data.append('password', formData.password);
               if (file) {
                    data.append('image', file);
               }

               await register(data);
               // After successful register, redirect to login
               navigate('/login');
          } catch (err) {
               console.error(err);
               setError(err.message || 'Failed to create account');
          }
     };

     return (
          <div className="container" style={{ padding: '4rem 0', maxWidth: '500px' }}>
               <div className="card">
                    <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>Create Account</h2>
                    {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} encType="multipart/form-data">

                         {/* Profile Image Upload */}
                         <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1rem' }}>
                              <div style={{
                                   width: '100px',
                                   height: '100px',
                                   borderRadius: '50%',
                                   backgroundColor: '#eee',
                                   marginBottom: '0.5rem',
                                   backgroundImage: `url(${imagePreview || ''})`,
                                   backgroundSize: 'cover',
                                   backgroundPosition: 'center',
                                   display: 'flex',
                                   alignItems: 'center',
                                   justifyContent: 'center',
                                   border: '2px solid var(--secondary-color)'
                              }}>
                                   {!imagePreview && <span style={{ color: '#999' }}>No Img</span>}
                              </div>
                              <label className="btn" style={{ fontSize: '0.8rem', backgroundColor: '#eee', color: '#333' }}>
                                   Upload Photo
                                   <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                              </label>
                         </div>

                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                              <input name="name" type="text" onChange={handleChange} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
                              <input name="email" type="email" onChange={handleChange} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password</label>
                              <input name="password" type="password" onChange={handleChange} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Confirm Password</label>
                              <input name="confirmPassword" type="password" onChange={handleChange} style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }} required />
                         </div>

                         <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Sign Up</button>
                    </form>
                    <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                         Already have an account? <Link to="/login" style={{ color: 'var(--secondary-color)' }}>Log In</Link>
                    </p>
               </div>
          </div>
     );
};

export default Register;
