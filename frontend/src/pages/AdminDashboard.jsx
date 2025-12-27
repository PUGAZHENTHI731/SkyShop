import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { BarChart, Package, Users, Settings, Plus, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { API_BASE_URL, getImageUrl } from '../api/client';

const AdminDashboard = () => {
     const { logout } = useAuth();
     const [products, setProducts] = useState([]);
     const [ads, setAds] = useState([]); // Array of ad objects
     const [stats, setStats] = useState({ users: 0, products: 0, revenue: 0, activeAds: 0 });

     const [showAddForm, setShowAddForm] = useState(false);
     const [showAdForm, setShowAdForm] = useState(false);

     // Add/Edit Product State
     const [isEditing, setIsEditing] = useState(false);
     const [editId, setEditId] = useState(null);
     const [productForm, setProductForm] = useState({ name: '', price: '', stock: '' });
     const [productImage, setProductImage] = useState(null);

     // Add Ad State
     const [adForm, setAdForm] = useState({ title: '', link: '', position: 'home_banner' });
     const [adImage, setAdImage] = useState(null);

     const refreshData = () => {
          console.log('Fetching data from:', API_BASE_URL);

          // Fetch Products
          axios.get(`${API_BASE_URL}/`)
               .then(response => {
                    console.log('Products response:', response.data);
                    const data = response.data;
                    if (data.products) setProducts(data.products);
                    else if (Array.isArray(data)) setProducts(data);
               })
               .catch(err => {
                    console.error('Error fetching products:', err);
                    console.error('Error details:', err.response?.data);
               });

          // Fetch Stats
          axios.get(`${API_BASE_URL}/stats`)
               .then(response => {
                    console.log('Stats response:', response.data);
                    setStats(response.data);
               })
               .catch(err => {
                    console.error('Error fetching stats:', err);
                    console.error('Error details:', err.response?.data);
               });

          // Fetch Ads
          axios.get(`${API_BASE_URL}/ads`)
               .then(response => {
                    console.log('Ads response:', response.data);
                    setAds(response.data);
               })
               .catch(err => {
                    console.error('Error fetching ads:', err);
                    console.error('Error details:', err.response?.data);
               });
     };

     useEffect(() => {
          refreshData();
     }, []);

     const handleSaveProduct = async (e) => {
          e.preventDefault();
          const formData = new FormData();
          formData.append('name', productForm.name);
          formData.append('price', productForm.price);
          formData.append('stock', productForm.stock);
          if (productImage) {
               formData.append('product', productImage);
          }

          try {
               const url = isEditing
                    ? `${API_BASE_URL}/update-product/${editId}`
                    : `${API_BASE_URL}/add-product`;

               const method = isEditing ? 'put' : 'post';

               const res = await axios[method](url, formData, {
                    headers: {
                         'Content-Type': 'multipart/form-data'
                    }
               });

               setShowAddForm(false);
               setProductForm({ name: '', price: '', stock: '' });
               setProductImage(null);
               setIsEditing(false);
               setEditId(null);
               refreshData();
               alert(isEditing ? 'Product updated successfully' : 'Product added successfully');
          } catch (err) {
               console.error(err);
               alert('Error saving product');
          }
     };

     const handleEditClick = (product) => {
          setProductForm({ name: product.name, price: product.price, stock: product.stock });
          setEditId(product.id);
          setIsEditing(true);
          setShowAddForm(true);
     };

     const handleDelete = async (id) => {
          if (!window.confirm('Are you sure you want to delete this product?')) return;
          try {
               await axios.delete(`${API_BASE_URL}/delete-product/${id}`);
               refreshData();
          } catch (err) { console.error(err); }
     };

     const handleAddAd = async (e) => {
          e.preventDefault();
          const formData = new FormData();
          formData.append('title', adForm.title);
          formData.append('link', adForm.link);
          formData.append('position', adForm.position);
          if (adImage) formData.append('image', adImage);

          try {
               console.log('Uploading ad...');
               const response = await axios.post(`${API_BASE_URL}/ads`, formData, {
                    headers: {
                         'Content-Type': 'multipart/form-data'
                    }
               });
               console.log('Ad upload response:', response.data);
               alert('Ad created successfully!');
               setShowAdForm(false);
               setAdForm({ title: '', link: '', position: 'home_banner' });
               setAdImage(null);
               refreshData();
          } catch (err) {
               console.error('Error uploading ad:', err);
               console.error('Error details:', err.response?.data);
               alert(`Failed to create ad: ${err.response?.data?.message || err.message}`);
          }
     };

     const handleDeleteAd = async (id) => {
          if (!window.confirm("Delete this ad?")) return;
          try {
               await axios.delete(`${API_BASE_URL}/ads/${id}`);
               refreshData();
          } catch (err) { console.error(err); }
     };

     return (
          <div className="admin-dashboard">
               <div className="container" style={{ padding: '2rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                         <h1>Admin Dashboard</h1>
                         <button onClick={logout} className="btn" style={{ border: '1px solid #ccc' }}>Logout</button>
                    </div>

                    {/* Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                         <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ padding: '1rem', backgroundColor: '#e0f7fa', borderRadius: '50%', color: 'var(--secondary-color)' }}>
                                   <Package size={24} />
                              </div>
                              <div>
                                   <h3>{stats.products}</h3>
                                   <p style={{ color: '#777' }}>Total Products</p>
                              </div>
                         </div>
                         <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ padding: '1rem', backgroundColor: '#e0f7fa', borderRadius: '50%', color: 'var(--secondary-color)' }}>
                                   <Users size={24} />
                              </div>
                              <div>
                                   <h3>{stats.users}</h3>
                                   <p style={{ color: '#777' }}>Active Users</p>
                              </div>
                         </div>
                         <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ padding: '1rem', backgroundColor: '#e0f7fa', borderRadius: '50%', color: 'var(--secondary-color)' }}>
                                   <BarChart size={24} />
                              </div>
                              <div>
                                   <h3>{stats.activeAds}</h3>
                                   <p style={{ color: '#777' }}>Active Ads</p>
                              </div>
                         </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
                         {/* Products Section (Left) */}
                         <div className="card">
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
                                   <h2>Products</h2>
                                   <button
                                        className="btn btn-primary"
                                        onClick={() => {
                                             setShowAddForm(!showAddForm);
                                             setIsEditing(false);
                                             setProductForm({ name: '', price: '', stock: '' });
                                        }}
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                   >
                                        {showAddForm ? <X size={18} /> : <Plus size={18} />}
                                        {showAddForm ? 'Close' : 'Add New'}
                                   </button>
                              </div>

                              {/* Add/Edit Product Form */}
                              {showAddForm && (
                                   <form onSubmit={handleSaveProduct} style={{ marginBottom: '2rem', padding: '1rem', background: '#f9f9f9', borderRadius: '8px' }}>
                                        <h3 style={{ marginBottom: '1rem' }}>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
                                        <div style={{ display: 'grid', gap: '1rem' }}>
                                             <input
                                                  type="text" placeholder="Product Name" required
                                                  value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                                                  style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                                             />
                                             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                                  <input
                                                       type="number" placeholder="Price" step="0.01" required
                                                       value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                                                       style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                                                  />
                                                  <input
                                                       type="number" placeholder="Stock" required
                                                       value={productForm.stock} onChange={e => setProductForm({ ...productForm, stock: e.target.value })}
                                                       style={{ padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }}
                                                  />
                                             </div>
                                             <div>
                                                  <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.2rem' }}>Image (Optional)</label>
                                                  <input
                                                       type="file" accept="image/*"
                                                       onChange={e => setProductImage(e.target.files[0])}
                                                       style={{ padding: '0.5rem' }}
                                                  />
                                             </div>
                                             <button type="submit" className="btn btn-primary">{isEditing ? 'Update Product' : 'Save Product'}</button>
                                        </div>
                                   </form>
                              )}

                              <div style={{ overflowX: 'auto' }}>
                                   <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                             <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
                                                  <th style={{ padding: '0.5rem' }}>Image</th>
                                                  <th style={{ padding: '0.5rem' }}>Name</th>
                                                  <th style={{ padding: '0.5rem' }}>Price</th>
                                                  <th style={{ padding: '0.5rem' }}>Stock</th>
                                                  <th style={{ padding: '0.5rem' }}>Actions</th>
                                             </tr>
                                        </thead>
                                        <tbody>
                                             {products.map(product => (
                                                  <tr key={product.id} style={{ borderBottom: '1px solid #eee' }}>
                                                       <td style={{ padding: '0.5rem' }}>
                                                            <div style={{
                                                                 width: '40px', height: '40px',
                                                                 backgroundColor: '#eee',
                                                                 backgroundImage: `url(${getImageUrl(product.image)})`,
                                                                 backgroundSize: 'cover'
                                                            }}></div>
                                                       </td>
                                                       <td style={{ padding: '1rem 0.5rem' }}>{product.name}</td>
                                                       <td style={{ padding: '1rem 0.5rem' }}>${Number(product.price).toFixed(2)}</td>
                                                       <td style={{ padding: '1rem 0.5rem' }}>{product.stock}</td>
                                                       <td style={{ padding: '1rem 0.5rem' }}>
                                                            <button onClick={() => handleEditClick(product)} style={{ color: 'var(--secondary-color)', border: 'none', background: 'none', marginRight: '1rem', cursor: 'pointer' }}>Edit</button>
                                                            <button onClick={() => handleDelete(product.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
                                                       </td>
                                                  </tr>
                                             ))}
                                        </tbody>
                                   </table>
                              </div>
                         </div>

                         {/* Ad Management Section (Right) */}
                         <div className="card">
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                   <h2>Ads</h2>
                                   <button onClick={() => setShowAdForm(!showAdForm)} className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>
                                        {showAdForm ? 'Cancel' : '+ Add Ad'}
                                   </button>
                              </div>

                              {showAdForm && (
                                   <form onSubmit={handleAddAd} style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f5f5f5', borderRadius: '4px' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                             <input type="text" placeholder="Ad Title" required value={adForm.title} onChange={e => setAdForm({ ...adForm, title: e.target.value })} style={{ padding: '0.4rem' }} />
                                             <input type="text" placeholder="Link URL" value={adForm.link} onChange={e => setAdForm({ ...adForm, link: e.target.value })} style={{ padding: '0.4rem' }} />
                                             <select value={adForm.position} onChange={e => setAdForm({ ...adForm, position: e.target.value })} style={{ padding: '0.4rem' }}>
                                                  <option value="home_banner">Home Banner</option>
                                                  <option value="sidebar">Sidebar</option>
                                             </select>
                                             <input type="file" required accept="image/*" onChange={e => setAdImage(e.target.files[0])} style={{ padding: '0.4rem' }} />
                                             <button type="submit" className="btn btn-primary">Create Ad</button>
                                        </div>
                                   </form>
                              )}

                              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                   {ads.map(ad => (
                                        <div key={ad.id} style={{ border: '1px solid #eee', padding: '0.5rem', borderRadius: '4px' }}>
                                             <div style={{ height: '80px', backgroundImage: `url(${getImageUrl(ad.image)})`, backgroundSize: 'cover', backgroundPosition: 'center', marginBottom: '0.5rem' }}></div>
                                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                  <div>
                                                       <h4 style={{ fontSize: '0.9rem', margin: 0 }}>{ad.title}</h4>
                                                       <span style={{ fontSize: '0.7rem', color: '#777' }}>{ad.position}</span>
                                                  </div>
                                                  <button onClick={() => handleDeleteAd(ad.id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>
                                                       <X size={16} />
                                                  </button>
                                             </div>
                                        </div>
                                   ))}
                                   {ads.length === 0 && <p style={{ color: '#999', textAlign: 'center' }}>No active ads</p>}
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default AdminDashboard;
