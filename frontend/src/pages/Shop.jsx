import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { API_BASE_URL, getImageUrl } from '../api/client';
import ProductModal from '../components/ProductModal';
import './Shop.css';

const Shop = () => {
     const { addToCart } = useCart();
     const [products, setProducts] = useState([]);
     const [loading, setLoading] = useState(true);
     const location = useLocation();
     const [selectedProduct, setSelectedProduct] = useState(null);

     // Get search query from URL
     const searchParams = new URLSearchParams(location.search);
     const searchQuery = searchParams.get('search') || '';

     useEffect(() => {
          axios.get(`${API_BASE_URL}/`)
               .then(response => {
                    const data = response.data;
                    if (data.products) setProducts(data.products);
                    else if (Array.isArray(data)) setProducts(data);
                    setLoading(false);
               })
               .catch(err => {
                    console.error(err);
                    setLoading(false);
               });
     }, []);

     // Filter products based on search
     const filteredProducts = products.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
     );

     if (loading) return <div className="container loading-container">Loading products...</div>;

     return (
          <div className="container shop-container">
               <h1 className="shop-title">
                    {searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
               </h1>

               {filteredProducts.length === 0 ? (
                    <p className="no-products-msg">No products found.</p>
               ) : (
                    <div className="product-grid">
                         {filteredProducts.map(product => (
                              <div key={product.id} className="card product-card">
                                   <div
                                        onClick={() => setSelectedProduct(product)}
                                        className="shop-product-image"
                                        style={{ backgroundImage: `url(${getImageUrl(product.image)})` }}
                                   >
                                        {!product.image && <span className="no-image-placeholder">No Image</span>}
                                   </div>
                                   <h3 onClick={() => setSelectedProduct(product)}>{product.name}</h3>
                                   <p className="shop-product-price">${Number(product.price).toFixed(2)}</p>
                                   <div className="shop-product-actions">
                                        <button
                                             className="btn btn-primary shop-product-btn"
                                             onClick={(e) => {
                                                  e.stopPropagation();
                                                  addToCart(product);
                                             }}
                                        >
                                             Add to Cart
                                        </button>
                                        <Link
                                             to="/cart"
                                             className="btn buy-now-shop-btn"
                                             onClick={(e) => {
                                                  e.stopPropagation();
                                                  addToCart(product);
                                             }}
                                        >
                                             Buy Now
                                        </Link>
                                   </div>
                              </div>
                         ))}
                    </div>
               )}

               <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
          </div>
     );
};

export default Shop;
