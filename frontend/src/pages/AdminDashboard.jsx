import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { BarChart, Package, Users, Settings, Plus, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { API_BASE_URL, getImageUrl } from '../api/client';
import './AdminDashboard.css';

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
               <div className="container shop-container">
                    <div className="admin-header">
                         <h1>Admin Dashboard</h1>
                         <button onClick={logout} className="btn admin-logout-btn">Logout</button>
                    </div>

                    {/* Stats */}
                    <div className="stats-grid">
                         <div className="card stat-card">
                              <div className="stat-icon">
                                   <Package size={24} />
                              </div>
                              <div className="stat-info">
                                   <h3>{stats.products}</h3>
                                   <p>Total Products</p>
                              </div>
                         </div>
                         <div className="card stat-card">
                              <div className="stat-icon">
                                   <Users size={24} />
                              </div>
                              <div className="stat-info">
                                   <h3>{stats.users}</h3>
                                   <p>Active Users</p>
                              </div>
                         </div>
                         <div className="card stat-card">
                              <div className="stat-icon">
                                   <BarChart size={24} />
                              </div>
                              <div className="stat-info">
                                   <h3>{stats.activeAds}</h3>
                                   <p>Active Ads</p>
                              </div>
                         </div>
                    </div>

                    <div className="dashboard-layout">
                         {/* Products Section (Left) */}
                         <div className="card">
                              <div className="section-header">
                                   <h2>Products</h2>
                                   <button
                                        className="btn btn-primary add-btn"
                                        onClick={() => {
                                             setShowAddForm(!showAddForm);
                                             setIsEditing(false);
                                             setProductForm({ name: '', price: '', stock: '' });
                                        }}
                                   >
                                        {showAddForm ? <X size={18} /> : <Plus size={18} />}
                                        {showAddForm ? 'Close' : 'Add New'}
                                   </button>
                              </div>

                              {/* Add/Edit Product Form */}
                              {showAddForm && (
                                   <form onSubmit={handleSaveProduct} className="admin-form">
                                        <h3>{isEditing ? 'Edit Product' : 'Add New Product'}</h3>
                                        <div className="form-grid">
                                             <input
                                                  type="text" placeholder="Product Name" required
                                                  value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                                                  className="form-input-admin"
                                             />
                                             <div className="form-row">
                                                  <input
                                                       type="number" placeholder="Price" step="0.01" required
                                                       value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                                                       className="form-input-admin"
                                                  />
                                                  <input
                                                       type="number" placeholder="Stock" required
                                                       value={productForm.stock} onChange={e => setProductForm({ ...productForm, stock: e.target.value })}
                                                       className="form-input-admin"
                                                  />
                                             </div>
                                             <div>
                                                  <label className="file-input-label">Image (Optional)</label>
                                                  <input
                                                       type="file" accept="image/*"
                                                       onChange={e => setProductImage(e.target.files[0])}
                                                       className="p-1"
                                                  />
                                             </div>
                                             <button type="submit" className="btn btn-primary">{isEditing ? 'Update Product' : 'Save Product'}</button>
                                        </div>
                                   </form>
                              )}

                              <div className="table-container">
                                   <table className="admin-table">
                                        <thead>
                                             <tr>
                                                  <th>Image</th>
                                                  <th>Name</th>
                                                  <th>Price</th>
                                                  <th>Stock</th>
                                                  <th>Actions</th>
                                             </tr>
                                        </thead>
                                        <tbody>
                                             {products.map(product => (
                                                  <tr key={product.id}>
                                                       <td>
                                                            <div
                                                                 className="product-img-small"
                                                                 style={{ backgroundImage: `url(${getImageUrl(product.image)})` }}
                                                            ></div>
                                                       </td>
                                                       <td>{product.name}</td>
                                                       <td>${Number(product.price).toFixed(2)}</td>
                                                       <td>{product.stock}</td>
                                                       <td>
                                                            <button onClick={() => handleEditClick(product)} className="action-btn-edit">Edit</button>
                                                            <button onClick={() => handleDelete(product.id)} className="action-btn-delete">Delete</button>
                                                       </td>
                                                  </tr>
                                             ))}
                                        </tbody>
                                   </table>
                              </div>
                         </div>

                         {/* Ad Management Section (Right) */}
                         <div className="card">
                              <div className="ad-header">
                                   <h2>Ads</h2>
                                   <button onClick={() => setShowAdForm(!showAdForm)} className="btn btn-primary ad-add-btn">
                                        {showAdForm ? 'Cancel' : '+ Add Ad'}
                                   </button>
                              </div>

                              {showAdForm && (
                                   <form onSubmit={handleAddAd} className="ad-form">
                                        <div className="ad-form-grid">
                                             <input type="text" placeholder="Ad Title" required value={adForm.title} onChange={e => setAdForm({ ...adForm, title: e.target.value })} className="ad-input" />
                                             <input type="text" placeholder="Link URL" value={adForm.link} onChange={e => setAdForm({ ...adForm, link: e.target.value })} className="ad-input" />
                                             <select value={adForm.position} onChange={e => setAdForm({ ...adForm, position: e.target.value })} className="ad-input">
                                                  <option value="home_banner">Home Banner</option>
                                                  <option value="sidebar">Sidebar</option>
                                             </select>
                                             <input type="file" required accept="image/*" onChange={e => setAdImage(e.target.files[0])} className="ad-input" />
                                             <button type="submit" className="btn btn-primary">Create Ad</button>
                                        </div>
                                   </form>
                              )}

                              <div className="ads-list">
                                   {ads.map(ad => (
                                        <div key={ad.id} className="ad-item">
                                             <div
                                                  className="ad-preview-img"
                                                  style={{ backgroundImage: `url(${getImageUrl(ad.image)})` }}
                                             ></div>
                                             <div className="ad-info">
                                                  <div className="ad-text">
                                                       <h4>{ad.title}</h4>
                                                       <span>{ad.position}</span>
                                                  </div>
                                                  <button onClick={() => handleDeleteAd(ad.id)} className="action-btn-delete">
                                                       <X size={16} />
                                                  </button>
                                             </div>
                                        </div>
                                   ))}
                                   {ads.length === 0 && <p className="text-center text-light">No active ads</p>}
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default AdminDashboard;
