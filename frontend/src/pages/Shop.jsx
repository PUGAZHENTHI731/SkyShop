import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { API_BASE_URL, getImageUrl } from '../api/client';
import ProductModal from '../components/ProductModal';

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

     if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading products...</div>;

     return (
          <div className="container" style={{ padding: '2rem 0' }}>
               <h1 style={{ marginBottom: '2rem', borderBottom: '2px solid var(--secondary-color)', display: 'inline-block' }}>
                    {searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
               </h1>

               {filteredProducts.length === 0 ? (
                    <p>No products found.</p>
               ) : (
                    <div className="product-grid" style={{
                         display: 'grid',
                         gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                         gap: '2rem'
                    }}>
                         {filteredProducts.map(product => (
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

               <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
          </div>
     );
};

export default Shop;
