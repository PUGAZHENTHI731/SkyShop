import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL, getImageUrl } from '../api/client';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
     const [user, setUser] = useState(null);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          // Check local storage for existing session
          const storedUser = localStorage.getItem('skyShopUser');
          if (storedUser) {
               setUser(JSON.parse(storedUser));
          }
          setLoading(false);
     }, []);

     const login = async (email, password) => {
          try {
               const response = await axios.post(`${API_BASE_URL}/login`, {
                    email,
                    password
               });

               const data = response.data;

               // Format user data
               const userData = {
                    ...data.message, // Contains id, name, email, role, profile_image
                    avatar: getImageUrl(data.message.profile_image) || `https://ui-avatars.com/api/?name=${data.message.name}&background=random`
               };

               setUser(userData);
               localStorage.setItem('skyShopUser', JSON.stringify(userData));
               return userData;
          } catch (error) {
               throw new Error(error.response?.data?.message || 'Login failed');
          }
     };

     const register = async (formData) => {
          // formData is expected to be a FormData object for file upload
          try {
               const response = await axios.post(`${API_BASE_URL}/signup`, formData, {
                    headers: {
                         'Content-Type': 'multipart/form-data'
                    }
               });

               // Auto login after register (optional, or just return true)
               return true;
          } catch (error) {
               throw new Error(error.response?.data?.message || 'Registration failed');
          }
     };

     const logout = () => {
          setUser(null);
          localStorage.removeItem('skyShopUser');
          localStorage.removeItem('skyShopCart');
     };

     const value = {
          user,
          login,
          register,
          logout,
          loading
     };

     return (
          <AuthContext.Provider value={value}>
               {!loading && children}
          </AuthContext.Provider>
     );
};
