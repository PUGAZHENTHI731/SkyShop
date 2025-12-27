import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';
import { API_BASE_URL } from '../api/client';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
     const [cartItems, setCartItems] = useState([]);
     const { user } = useAuth();

     useEffect(() => {
          if (user) {
               // Fetch cart from API
               axios.get(`${API_BASE_URL}/cart/${user.id}`)
                    .then(response => {
                         // Map keys if necessary, API returns flat structure for now
                         // API returns: id (cart item id), product_id, quantity, name, price, image
                         setCartItems(response.data);
                    })
                    .catch(err => console.error("Failed to load cart", err));
          } else {
               // Local storage fallback for guest
               const storedCart = localStorage.getItem('skyShopCart');
               if (storedCart) {
                    setCartItems(JSON.parse(storedCart));
               } else {
                    setCartItems([]);
               }
          }
     }, [user]);

     // Sync to local storage for guests
     useEffect(() => {
          if (!user) {
               localStorage.setItem('skyShopCart', JSON.stringify(cartItems));
          }
     }, [cartItems, user]);

     const addToCart = async (product) => {
          if (user) {
               try {
                    await axios.post(`${API_BASE_URL}/cart/add`, {
                         user_id: user.id,
                         product_id: product.id,
                         quantity: 1
                    });
                    // Refresh cart
                    const response = await axios.get(`${API_BASE_URL}/cart/${user.id}`);
                    setCartItems(response.data);
               } catch (err) {
                    console.error("Add to cart failed", err);
               }
          } else {
               // Guest Logic
               setCartItems(prevItems => {
                    const existingItem = prevItems.find(item => item.id === product.id);
                    if (existingItem) {
                         return prevItems.map(item =>
                              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                         );
                    }
                    return [...prevItems, { ...product, quantity: 1 }];
               });
          }
     };

     const removeFromCart = async (cartItemId) => {
          // Note: For guests, cartItemId is product.id. For users, it's cart.id (primary key)
          if (user) {
               try {
                    await axios.delete(`${API_BASE_URL}/cart/remove/${cartItemId}`);
                    setCartItems(prev => prev.filter(item => item.id !== cartItemId));
               } catch (err) { console.error(err); }
          } else {
               setCartItems(prevItems => prevItems.filter(item => item.id !== cartItemId));
          }
     };

     const updateQuantity = async (cartItemId, quantity) => {
          if (quantity < 1) return;

          if (user) {
               try {
                    await axios.put(`${API_BASE_URL}/cart/update/${cartItemId}`, {
                         quantity
                    });
                    setCartItems(prevItems =>
                         prevItems.map(item => item.id === cartItemId ? { ...item, quantity } : item)
                    );
               } catch (err) { console.error(err); }
          } else {
               setCartItems(prevItems =>
                    prevItems.map(item => item.id === cartItemId ? { ...item, quantity } : item)
               );
          }
     };

     const clearCart = async () => {
          if (user) {
               try {
                    await axios.delete(`${API_BASE_URL}/cart/clear/${user.id}`);
                    setCartItems([]);
               } catch (err) { console.error(err); }
          } else {
               setCartItems([]);
          }
     };

     const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
     const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

     const value = {
          cartItems,
          addToCart,
          removeFromCart,
          updateQuantity,
          clearCart,
          cartCount,
          cartTotal
     };

     return (
          <CartContext.Provider value={value}>
               {children}
          </CartContext.Provider>
     );
};
