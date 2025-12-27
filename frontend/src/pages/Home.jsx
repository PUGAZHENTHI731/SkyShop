import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { API_BASE_URL, getImageUrl } from '../api/client';
import ProductModal from '../components/ProductModal';
import './Home.css';

const Home = () => {
     const { addToCart } = useCart();
     const [products, setProducts] = useState([]);
     const [ads, setAds] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState('');
     const [selectedProduct, setSelectedProduct] = useState(null);

     useEffect(() => {
          // Fetch Products
          axios.get(`${API_BASE_URL}/`)
               .then(response => {
                    const data = response.data;
                    if (data.products) {
                         setProducts(data.products);
                    } else if (Array.isArray(data)) {
                         setProducts(data);
                    }
                    setLoading(false);
               })
               .catch(err => {
                    console.error(err);
                    setError('Could not load products. Please try again later.');
                    setLoading(false);
               });

          // Fetch Ads
          axios.get(`${API_BASE_URL}/ads`)
               .then(response => setAds(response.data))
               .catch(err => console.error(err));
     }, []);

     if (loading) return <div className="container loading-container">Loading products...</div>;
     if (error) return <div className="container error-container">{error}</div>;

     // Filter for Home Banner
     const homeAds = ads.filter(ad => ad.position === 'home_banner');
     const bannerAd = homeAds.length > 0 ? homeAds[0] : null;

     return (
          <div className="home-page">
               {/* Hero Section with Ad Banner */}
               {bannerAd && (
                    <div
                         className={`hero-banner ${bannerAd.link ? 'clickable' : ''}`}
                         style={{ backgroundImage: `url(${getImageUrl(bannerAd.image)})` }}
                         onClick={() => {
                              if (bannerAd.link) {
                                   window.open(bannerAd.link, '_blank');
                              }
                         }}
                    >
                         {bannerAd.title && (
                              <div className="hero-banner-title">
                                   {bannerAd.title}
                              </div>
                         )}
                    </div>
               )}

               {/* Trending Products */}
               <div className="container trending-section">
                    <h2 className="section-title">Trending Products</h2>
                    {products.length === 0 ? (
                         <p className="empty-products-msg">No products available yet.</p>
                    ) : (
                         <div className="product-grid">
                              {products.slice(0, 4).map(product => (
                                   <div key={product.id} className="card product-card">
                                        <div
                                             onClick={() => setSelectedProduct(product)}
                                             className="product-card-image"
                                             style={{ backgroundImage: `url(${getImageUrl(product.image)})` }}
                                        >
                                             {!product.image && <span className="no-image-placeholder">No Image</span>}
                                        </div>
                                        <h3 onClick={() => setSelectedProduct(product)}>{product.name}</h3>
                                        <p className="product-card-price">${Number(product.price).toFixed(2)}</p>
                                        <div className="product-card-actions">
                                             <button
                                                  className="btn btn-primary product-card-btn"
                                                  onClick={(e) => {
                                                       e.stopPropagation();
                                                       addToCart(product);
                                                  }}
                                             >
                                                  Add to Cart
                                             </button>
                                             <Link
                                                  to="/cart"
                                                  className="btn buy-now-home-btn"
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
                    <div className="view-all-container">
                         <Link to="/shop" className="btn view-all-btn">View All Products</Link>
                    </div>
               </div>

               <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
          </div>
     );
};

export default Home;
