import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
     const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

     if (cartItems.length === 0) {
          return (
               <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                    <h2>Your Cart is Empty</h2>
                    <p style={{ margin: '1rem 0' }}>Looks like you haven't added anything yet.</p>
                    <Link to="/" className="btn btn-primary">Start Shopping</Link>
               </div>
          );
     }

     return (
          <div className="container" style={{ padding: '2rem 0' }}>
               <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>

               <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
                    {/* Cart Items List */}
                    <div className="card">
                         {cartItems.map(item => (
                              <div key={item.id} style={{
                                   display: 'flex',
                                   gap: '1rem',
                                   paddingBottom: '1rem',
                                   marginBottom: '1rem',
                                   borderBottom: '1px solid #eee',
                                   alignItems: 'center'
                              }}>
                                   <div style={{ width: '80px', height: '80px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}></div>
                                   <div style={{ flex: 1 }}>
                                        <h3>{item.name}</h3>
                                        <p style={{ color: '#777' }}>${item.price.toFixed(2)}</p>
                                   </div>

                                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <button
                                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                             style={{ background: '#eee', border: 'none', borderRadius: '4px', padding: '0.25rem' }}
                                        >
                                             <Minus size={16} />
                                        </button>
                                        <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                        <button
                                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                             style={{ background: '#eee', border: 'none', borderRadius: '4px', padding: '0.25rem' }}
                                        >
                                             <Plus size={16} />
                                        </button>
                                   </div>

                                   <div style={{ fontWeight: 'bold', width: '80px', textAlign: 'right' }}>
                                        ${(item.price * item.quantity).toFixed(2)}
                                   </div>

                                   <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer' }}
                                   >
                                        <Trash2 size={20} />
                                   </button>
                              </div>
                         ))}
                         <button onClick={clearCart} style={{ color: 'red', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}>Clear Cart</button>
                    </div>

                    {/* Order Summary */}
                    <div className="card" style={{ height: 'fit-content' }}>
                         <h2 style={{ marginBottom: '1rem' }}>Order Summary</h2>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                              <span>Subtotal</span>
                              <span>${cartTotal.toFixed(2)}</span>
                         </div>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                              <span>Shipping</span>
                              <span>Free</span>
                         </div>
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.2rem', borderTop: '2px solid #eee', paddingTop: '1rem' }}>
                              <span>Total</span>
                              <span>${cartTotal.toFixed(2)}</span>
                         </div>
                         <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>Proceed to Checkout</button>
                    </div>
               </div>
          </div>
     );
};

export default Cart;
