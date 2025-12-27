import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
     const [email, setEmail] = useState('');
     const [password, setPassword] = useState('');
     const [error, setError] = useState('');
     const { login } = useAuth();
     const navigate = useNavigate();

     const handleSubmit = async (e) => {
          e.preventDefault();
          try {
               setError('');
               await login(email, password);
               navigate('/');
          } catch (err) {
               setError('Failed to log in. Try admin@skyshop.com / admin');
          }
     };

     return (
          <div className="container login-container">
               <div className="card">
                    <h2 className="login-title">Login</h2>
                    {error && <div className="login-error">{error}</div>}
                    <form onSubmit={handleSubmit} className="login-form">
                         <div className="login-input-group">
                              <label className="login-label">Email</label>
                              <input
                                   type="email"
                                   value={email}
                                   onChange={(e) => setEmail(e.target.value)}
                                   className="login-input"
                                   required
                              />
                         </div>
                         <div className="login-input-group">
                              <label className="login-label">Password</label>
                              <input
                                   type="password"
                                   value={password}
                                   onChange={(e) => setPassword(e.target.value)}
                                   className="login-input"
                                   required
                              />
                         </div>
                         <button type="submit" className="btn btn-primary login-submit-btn">Log In</button>
                    </form>
                    <p className="login-footer">
                         Don't have an account? <Link to="/register" className="login-link">Sign Up</Link>
                    </p>
               </div>
          </div>
     );
};

export default Login;
