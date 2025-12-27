import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { API_BASE_URL, getImageUrl } from '../api/client';
import ProductModal from '../components/ProductModal';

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

     if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading products...</div>;
     if (error) return <div className="container" style={{ padding: '4rem', textAlign: 'center', color: 'red' }}>{error}</div>;

     // Filter for Home Banner
     const homeAds = ads.filter(ad => ad.position === 'home_banner');
     const bannerAd = homeAds.length > 0 ? homeAds[0] : null;

     return (
          <div className="home-page">
               {/* Hero Section with Ad Banner */}
               {bannerAd && (
                    <div
                         className="hero-banner"
                         style={{
                              width: '100%',
                              height: 'clamp(200px, 50vw, 400px)', // Responsive height
                              backgroundImage: `url(${getImageUrl(bannerAd.image)})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              marginBottom: '2rem',
                              position: 'relative',
                              cursor: bannerAd.link ? 'pointer' : 'default'
                         }}
                         onClick={() => {
                              if (bannerAd.link) {
                                   window.open(bannerAd.link, '_blank');
                              }
                         }}
                    >
                         {bannerAd.title && (
                              <div style={{
                                   position: 'absolute',
                                   bottom: '1rem',
                                   left: '1rem',
                                   right: '1rem',
                                   backgroundColor: 'rgba(0,0,0,0.7)',
                                   color: 'white',
                                   padding: 'clamp(0.5rem, 2vw, 1rem) clamp(1rem, 3vw, 2rem)',
                                   borderRadius: '8px',
                                   fontSize: 'clamp(1rem, 3vw, 1.5rem)',
                                   fontWeight: 'bold'
                              }}>
                                   {bannerAd.title}
                              </div>
                         )}
                    </div>
               )}

               {/* Trending Products */}
               <div className="container" style={{ marginBottom: '4rem' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Trending Products</h2>
                    {products.length === 0 ? (
                         <p style={{ textAlign: 'center' }}>No products available yet.</p>
                    ) : (
                         <div className="product-grid" style={{
                              display: 'grid',
                              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                              gap: '2rem'
                         }}>
                              {products.slice(0, 4).map(product => (
                                   <div key={product.id} className="card product-card">
                                        <div
                                             onClick={() => setSelectedProduct(product)}
                                             style={{
                                                  height: '200px',
                                                  backgroundColor: '#f0f0f0',
                                                  marginBottom: '1rem',
                                                  backgroundImage: `url(${getImageUrl(product.image)})`,
                                                  backgroundSize: 'cover',
                                                  backgroundPosition: 'center',
                                                  cursor: 'pointer'
                                             }}
                                        >
                                             {!product.image && <span style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#ccc' }}>No Image</span>}
                                        </div>
                                        <h3 onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>{product.name}</h3>
                                        <p style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>${Number(product.price).toFixed(2)}</p>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                             <button
                                                  className="btn btn-primary"
                                                  style={{ width: '100%', fontSize: '0.9rem', padding: '0.5rem' }}
                                                  onClick={(e) => {
                                                       e.stopPropagation();
                                                       addToCart(product);
                                                  }}
                                             >
                                                  Add to Cart
                                             </button>
                                             <Link
                                                  to="/cart"
                                                  className="btn"
                                                  style={{
                                                       width: '100%',
                                                       fontSize: '0.9rem',
                                                       padding: '0.5rem',
                                                       backgroundColor: '#28a745',
                                                       color: 'white',
                                                       textAlign: 'center',
                                                       textDecoration: 'none',
                                                       display: 'flex',
                                                       alignItems: 'center',
                                                       justifyContent: 'center'
                                                  }}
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
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                         <Link to="/shop" className="btn" style={{ border: '1px solid var(--secondary-color)', color: 'var(--secondary-color)' }}>View All Products</Link>
                    </div>
               </div>

               <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
          </div>
     );
};

export default Home;
