import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../api/client';
import { X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductModal.css';

const ProductModal = ({ product, onClose }) => {
     const { addToCart } = useCart();

     if (!product) return null;

     return (
          <div className="modal-overlay" onClick={onClose}>
               <div className="modal-container" onClick={e => e.stopPropagation()}>

                    <button
                         onClick={onClose}
                         className="modal-close"
                    >
                         <X size={24} color="#666" />
                    </button>

                    <div
                         className="modal-image"
                         style={{ backgroundImage: `url(${getImageUrl(product.image)})` }}
                    ></div>

                    <div className="modal-content">
                         <h2 className="modal-title">{product.name}</h2>
                         <p className="modal-price">
                              ${Number(product.price).toFixed(2)}
                         </p>

                         <div className="modal-meta">
                              <span className={`stock-badge ${Number(product.stock) > 0 ? 'stock-in' : 'stock-out'}`}>
                                   {Number(product.stock) > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                              </span>
                              <span className="modal-id">ID: {product.id}</span>
                         </div>

                         <p className="modal-description">
                              Experience the quality of {product.name}. Perfect for your collection. {Number(product.stock) < 5 && 'Hurry, limited stock available!'}
                         </p>

                         <div className="modal-actions">
                              <button
                                   className="btn btn-primary cart-btn"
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
                                   className={`btn buy-now-btn ${Number(product.stock) <= 0 ? 'disabled' : ''}`}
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
