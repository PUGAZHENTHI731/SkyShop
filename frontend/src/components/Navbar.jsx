import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
     const { user, logout } = useAuth();
     const { cartCount } = useCart();
     const navigate = useNavigate();
     const [showMenu, setShowMenu] = useState(false);
     const [searchQuery, setSearchQuery] = useState('');

     const handleSearch = () => {
          if (searchQuery.trim()) {
               navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
               setSearchQuery('');
          }
     };

     const handleLogout = () => {
          logout();
          navigate('/');
     };

     return (
          <nav className="navbar">
               <div className="container navbar-content">
                    <Link to="/" className="logo">
                         SkyShop
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                         className="mobile-menu-toggle hide-desktop"
                         onClick={() => setShowMenu(!showMenu)}
                         aria-label="Toggle menu"
                    >
                         <Menu size={24} />
                    </button>

                    {/* Desktop Search Bar */}
                    <div className="search-bar hide-mobile">
                         <input
                              type="text"
                              placeholder="Search products..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                         />
                         <button className="search-btn" onClick={handleSearch}>
                              <Search size={20} />
                         </button>
                    </div>

                    {/* Desktop Nav Links */}
                    <div className="nav-links hide-mobile">
                         <Link to="/">Home</Link>
                         <Link to="/shop">Shop</Link>
                         <Link to="/contact">Contact</Link>
                         {user && user.role === 'admin' && (
                              <Link to="/admin" style={{ color: 'var(--secondary-color)' }}>
                                   <LayoutDashboard size={18} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
                                   Admin
                              </Link>
                         )}
                    </div>

                    {/* Desktop Actions */}
                    <div className="nav-actions hide-mobile">
                         <Link to="/cart" className="action-btn">
                              <ShoppingCart size={24} />
                              <span className="badge">{cartCount}</span>
                         </Link>

                         {user ? (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                   <div
                                        style={{
                                             width: '32px',
                                             height: '32px',
                                             borderRadius: '50%',
                                             backgroundImage: `url(${user.avatar})`,
                                             backgroundSize: 'cover',
                                             backgroundPosition: 'center',
                                             border: '2px solid var(--secondary-color)'
                                        }}
                                        title={user.name}
                                   />
                                   <button
                                        onClick={handleLogout}
                                        className="action-btn"
                                        title="Logout"
                                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                                   >
                                        <LogOut size={24} />
                                   </button>
                              </div>
                         ) : (
                              <Link to="/login" className="action-btn">
                                   <User size={24} />
                                   <span style={{ marginLeft: '0.5rem', fontSize: '0.9rem' }}>Login</span>
                              </Link>
                         )}
                    </div>

                    {/* Mobile Cart Icon (Always Visible) */}
                    <Link to="/cart" className="action-btn hide-desktop" style={{ marginLeft: 'auto', marginRight: '0.5rem' }}>
                         <ShoppingCart size={24} />
                         <span className="badge">{cartCount}</span>
                    </Link>
               </div>

               {/* Mobile Menu Dropdown */}
               {showMenu && (
                    <div className="mobile-menu hide-desktop">
                         {/* Mobile Search */}
                         <div className="mobile-search">
                              <input
                                   type="text"
                                   placeholder="Search products..."
                                   value={searchQuery}
                                   onChange={(e) => setSearchQuery(e.target.value)}
                                   onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                             handleSearch();
                                             setShowMenu(false);
                                        }
                                   }}
                              />
                              <button className="search-btn" onClick={() => { handleSearch(); setShowMenu(false); }}>
                                   <Search size={20} />
                              </button>
                         </div>

                         {/* Mobile Nav Links */}
                         <Link to="/" onClick={() => setShowMenu(false)}>Home</Link>
                         <Link to="/shop" onClick={() => setShowMenu(false)}>Shop</Link>
                         <Link to="/contact" onClick={() => setShowMenu(false)}>Contact</Link>

                         {user && user.role === 'admin' && (
                              <Link to="/admin" onClick={() => setShowMenu(false)} style={{ color: 'var(--secondary-color)' }}>
                                   <LayoutDashboard size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                   Admin Panel
                              </Link>
                         )}

                         {/* Mobile User Actions */}
                         <div className="mobile-user-section">
                              {user ? (
                                   <>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderTop: '1px solid #eee' }}>
                                             <div
                                                  style={{
                                                       width: '40px',
                                                       height: '40px',
                                                       borderRadius: '50%',
                                                       backgroundImage: `url(${user.avatar})`,
                                                       backgroundSize: 'cover',
                                                       backgroundPosition: 'center',
                                                       border: '2px solid var(--secondary-color)'
                                                  }}
                                             />
                                             <span style={{ fontWeight: '500' }}>{user.name}</span>
                                        </div>
                                        <button
                                             onClick={() => { handleLogout(); setShowMenu(false); }}
                                             style={{
                                                  width: '100%',
                                                  padding: '0.75rem',
                                                  background: 'none',
                                                  border: 'none',
                                                  textAlign: 'left',
                                                  cursor: 'pointer',
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: '0.5rem',
                                                  color: '#d32f2f'
                                             }}
                                        >
                                             <LogOut size={20} />
                                             Logout
                                        </button>
                                   </>
                              ) : (
                                   <Link to="/login" onClick={() => setShowMenu(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', borderTop: '1px solid #eee' }}>
                                        <User size={20} />
                                        Login
                                   </Link>
                              )}
                         </div>
                    </div>
               )}
          </nav>
     );
};

export default Navbar;

