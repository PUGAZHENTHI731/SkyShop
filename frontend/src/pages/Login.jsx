import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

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
          <div className="container" style={{ padding: '4rem 0', maxWidth: '400px' }}>
               <div className="card">
                    <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>Login</h2>
                    {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
                              <input
                                   type="email"
                                   value={email}
                                   onChange={(e) => setEmail(e.target.value)}
                                   style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                   required
                              />
                         </div>
                         <div>
                              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Password</label>
                              <input
                                   type="password"
                                   value={password}
                                   onChange={(e) => setPassword(e.target.value)}
                                   style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                   required
                              />
                         </div>
                         <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Log In</button>
                    </form>
                    <p style={{ marginTop: '1rem', textAlign: 'center' }}>
                         Don't have an account? <Link to="/register" style={{ color: 'var(--secondary-color)' }}>Sign Up</Link>
                    </p>
               </div>
          </div>
     );
};

export default Login;
