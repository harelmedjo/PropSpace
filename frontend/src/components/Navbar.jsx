import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { Home, LayoutDashboard, User, LogOut, LogIn, Menu, X, PlusCircle } from 'lucide-react';

export const Navbar = ({ currentPath, setPath }) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (path) => {
    setPath(path);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    handleNav('/');
  };

  const isActive = (path) => currentPath === path;

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 999,
      background: 'rgba(16, 20, 30, 0.75)',
      backdropFilter: 'blur(14px)',
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Brand Logo */}
      <div 
        onClick={() => handleNav('/')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontFamily: 'var(--font-heading)',
          fontWeight: 800,
          fontSize: '1.6rem',
          letterSpacing: '-0.5px'
        }}
      >
        <span style={{
          background: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 100%)',
          padding: '6px 10px',
          borderRadius: '8px',
          color: '#080b11',
          fontSize: '1.2rem',
          fontWeight: 900
        }}>P</span>
        <span className="gradient-text">PropSpace</span>
      </div>

      {/* Desktop Navigation Links */}
      <div style={{ display: 'none', alignItems: 'center', gap: '8px' }} className="desktop-menu">
        <button 
          onClick={() => handleNav('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '8px',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            color: isActive('/') ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive('/') ? 'rgba(255,255,255,0.06)' : 'transparent',
            transition: 'all 0.2s'
          }}
        >
          <Home size={16} /> Home
        </button>

        {user ? (
          <>
            <button 
              onClick={() => handleNav('/dashboard')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 500,
                cursor: 'pointer',
                color: isActive('/dashboard') ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: isActive('/dashboard') ? 'rgba(255,255,255,0.06)' : 'transparent',
                transition: 'all 0.2s'
              }}
            >
              <LayoutDashboard size={16} /> My Listings
            </button>
            
            <button 
              onClick={() => handleNav('/profile')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 500,
                cursor: 'pointer',
                color: isActive('/profile') ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: isActive('/profile') ? 'rgba(255,255,255,0.06)' : 'transparent',
                transition: 'all 0.2s'
              }}
            >
              <User size={16} /> Profile
            </button>
          </>
        ) : null}
      </div>

      {/* Desktop Auth Controls */}
      <div style={{ display: 'none', alignItems: 'center', gap: '16px' }} className="desktop-menu">
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => handleNav('/profile')}>
              <img 
                src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80'} 
                alt="user avatar" 
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '1.5px solid var(--primary)'
                }}
              />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Hi, {user.name.split(' ')[0]}
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="btn btn-secondary btn-sm"
              style={{ padding: '6px 12px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <LogOut size={13} /> Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={() => handleNav('/login')}
              style={{
                fontSize: '0.9rem',
                fontWeight: 500,
                padding: '8px 16px',
                cursor: 'pointer',
                color: 'var(--text-primary)'
              }}
            >
              Login
            </button>
            <button 
              onClick={() => handleNav('/register')}
              className="btn btn-primary btn-sm"
            >
              Register
            </button>
          </div>
        )}
      </div>

      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6px',
          borderRadius: '6px',
          border: '1px solid var(--border-color)',
          cursor: 'pointer',
          color: 'var(--text-primary)'
        }}
        className="mobile-toggle"
      >
        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'rgba(16, 20, 30, 0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border-color)',
          padding: '16px 24px 24px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <button 
            onClick={() => handleNav('/')}
            style={{
              padding: '10px',
              textAlign: 'left',
              borderBottom: '1px solid rgba(255,255,255,0.03)',
              color: isActive('/') ? 'var(--primary)' : 'var(--text-primary)',
              fontWeight: isActive('/') ? 600 : 500
            }}
          >
            Home Feed
          </button>
          
          {user ? (
            <>
              <button 
                onClick={() => handleNav('/dashboard')}
                style={{
                  padding: '10px',
                  textAlign: 'left',
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  color: isActive('/dashboard') ? 'var(--primary)' : 'var(--text-primary)',
                  fontWeight: isActive('/dashboard') ? 600 : 500
                }}
              >
                My Listings
              </button>
              
              <button 
                onClick={() => handleNav('/profile')}
                style={{
                  padding: '10px',
                  textAlign: 'left',
                  borderBottom: '1px solid rgba(255,255,255,0.03)',
                  color: isActive('/profile') ? 'var(--primary)' : 'var(--text-primary)',
                  fontWeight: isActive('/profile') ? 600 : 500
                }}
              >
                Profile Settings
              </button>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '12px',
                marginTop: '8px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img 
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80'} 
                    alt="avatar" 
                    style={{ width: '32px', height: '32px', borderRadius: '50%' }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{user.name}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              <button 
                onClick={() => handleNav('/login')}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                Login
              </button>
              <button 
                onClick={() => handleNav('/register')}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Register
              </button>
            </div>
          )}
        </div>
      )}

      {/* Inject Media Queries directly */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}} />
    </nav>
  );
};
