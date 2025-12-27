import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Register.css';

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
          <div className="container auth-container">
               <div className="card">
                    <h2 className="auth-title">Create Account</h2>
                    {error && <div className="auth-error">{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form" encType="multipart/form-data">

                         {/* Profile Image Upload */}
                         <div className="avatar-upload-section">
                              <div
                                   className="avatar-preview"
                                   style={{ backgroundImage: `url(${imagePreview || ''})` }}
                              >
                                   {!imagePreview && <span className="no-img-text">No Img</span>}
                              </div>
                              <label className="btn upload-btn">
                                   Upload Photo
                                   <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                              </label>
                         </div>

                         <div className="form-group">
                              <label className="form-label">Full Name</label>
                              <input name="name" type="text" onChange={handleChange} className="form-input" required />
                         </div>
                         <div className="form-group">
                              <label className="form-label">Email</label>
                              <input name="email" type="email" onChange={handleChange} className="form-input" required />
                         </div>
                         <div className="form-group">
                              <label className="form-label">Password</label>
                              <input name="password" type="password" onChange={handleChange} className="form-input" required />
                         </div>
                         <div className="form-group">
                              <label className="form-label">Confirm Password</label>
                              <input name="confirmPassword" type="password" onChange={handleChange} className="form-input" required />
                         </div>

                         <button type="submit" className="btn btn-primary auth-submit-btn">Sign Up</button>
                    </form>
                    <p className="auth-footer">
                         Already have an account? <Link to="/login" className="auth-link">Log In</Link>
                    </p>
               </div>
          </div>
     );
};

export default Register;
