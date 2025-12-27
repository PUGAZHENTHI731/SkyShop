import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
     const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

     if (cartItems.length === 0) {
          return (
               <div className="container empty-cart-container">
                    <h2>Your Cart is Empty</h2>
                    <p className="empty-cart-msg">Looks like you haven't added anything yet.</p>
                    <Link to="/" className="btn btn-primary">Start Shopping</Link>
               </div>
          );
     }

     return (
          <div className="container cart-container">
               <h1 className="cart-title">Shopping Cart</h1>

               <div className="cart-layout">
                    {/* Cart Items List */}
                    <div className="card">
                         {cartItems.map(item => (
                              <div key={item.id} className="cart-item">
                                   <div className="cart-item-image-placeholder"></div>
                                   <div className="cart-item-details">
                                        <h3>{item.name}</h3>
                                        <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                   </div>

                                   <div className="quantity-controls">
                                        <button
                                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                             className="quantity-btn"
                                        >
                                             <Minus size={16} />
                                        </button>
                                        <span className="quantity-display">{item.quantity}</span>
                                        <button
                                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                             className="quantity-btn"
                                        >
                                             <Plus size={16} />
                                        </button>
                                   </div>

                                   <div className="cart-item-subtotal">
                                        ${(item.price * item.quantity).toFixed(2)}
                                   </div>

                                   <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="remove-item-btn"
                                   >
                                        <Trash2 size={20} />
                                   </button>
                              </div>
                         ))}
                         <button onClick={clearCart} className="clear-cart-btn">Clear Cart</button>
                    </div>

                    {/* Order Summary */}
                    <div className="card order-summary-card">
                         <h2 className="order-summary-title">Order Summary</h2>
                         <div className="summary-row">
                              <span>Subtotal</span>
                              <span>${cartTotal.toFixed(2)}</span>
                         </div>
                         <div className="summary-row">
                              <span>Shipping</span>
                              <span>Free</span>
                         </div>
                         <div className="summary-total">
                              <span>Total</span>
                              <span>${cartTotal.toFixed(2)}</span>
                         </div>
                         <button className="btn btn-primary checkout-btn">Proceed to Checkout</button>
                    </div>
               </div>
          </div>
     );
};

export default Cart;
