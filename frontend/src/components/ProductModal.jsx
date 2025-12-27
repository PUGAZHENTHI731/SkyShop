import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../api/client';
import { X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductModal = ({ product, onClose }) => {
     const { addToCart } = useCart();

     if (!product) return null;

     return (
          <div style={{
               position: 'fixed',
               top: 0,
               left: 0,
               right: 0,
               bottom: 0,
               backgroundColor: 'rgba(0, 0, 0, 0.5)',
               backdropFilter: 'blur(5px)',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               zIndex: 1000
          }} onClick={onClose}>
               <div style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    maxWidth: '800px',
                    width: '90%',
                    maxHeight: '90vh',
                    overflow: 'auto',
                    position: 'relative',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '2rem',
                    padding: '2rem',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
               }} onClick={e => e.stopPropagation()}>

                    <button
                         onClick={onClose}
                         style={{
                              position: 'absolute',
                              top: '1rem',
                              right: '1rem',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              padding: '0.5rem'
                         }}
                    >
                         <X size={24} color="#666" />
                    </button>

                    <div style={{
                         height: '400px',
                         backgroundColor: '#f8f9fa',
                         borderRadius: '8px',
                         backgroundImage: `url(${getImageUrl(product.image)})`,
                         backgroundSize: 'contain',
                         backgroundRepeat: 'no-repeat',
                         backgroundPosition: 'center'
                    }}></div>

                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                         <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1a1a1a' }}>{product.name}</h2>
                         <p style={{ fontSize: '1.5rem', color: 'var(--secondary-color)', fontWeight: 'bold', marginBottom: '1rem' }}>
                              ${Number(product.price).toFixed(2)}
                         </p>

                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                              <span style={{
                                   padding: '0.25rem 0.75rem',
                                   borderRadius: '20px',
                                   backgroundColor: Number(product.stock) > 0 ? '#e3fcef' : '#ffebe6',
                                   color: Number(product.stock) > 0 ? '#006644' : '#bf2600',
                                   fontSize: '0.9rem',
                                   fontWeight: '500'
                              }}>
                                   {Number(product.stock) > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                              </span>
                              <span style={{ fontSize: '0.9rem', color: '#666' }}>ID: {product.id}</span>
                         </div>

                         <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '2rem' }}>
                              Experience the quality of {product.name}. Perfect for your collection. {Number(product.stock) < 5 && 'Hurry, limited stock available!'}
                         </p>

                         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                              <button
                                   className="btn btn-primary"
                                   style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.75rem',
                                        padding: '1rem',
                                        fontSize: '1.1rem'
                                   }}
                                   onClick={() => {
                                        addToCart(product);
                                   }}
                                   disabled={Number(product.stock) <= 0}
                              >
                                   <ShoppingCart size={20} />
                                   Add to Cart
                              </button>

                              <Link
                                   to="/cart"
                                   className="btn"
                                   style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.75rem',
                                        padding: '1rem',
                                        fontSize: '1.1rem',
                                        backgroundColor: '#28a745',
                                        color: 'white',
                                        textDecoration: 'none',
                                        opacity: Number(product.stock) <= 0 ? 0.5 : 1,
                                        pointerEvents: Number(product.stock) <= 0 ? 'none' : 'auto'
                                   }}
                                   onClick={() => {
                                        addToCart(product);
                                   }}
                              >
                                   Buy Now
                              </Link>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default ProductModal;
