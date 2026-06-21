import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext.jsx';
import { Navbar } from './components/Navbar.jsx';
import { Toast } from './components/Toast.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';
import { Home } from './pages/Home.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Profile } from './pages/Profile.jsx';
import { PropertyDetail } from './pages/PropertyDetail.jsx';
import { Login } from './pages/Login.jsx';
import { Register } from './pages/Register.jsx';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  
  // Toast state
  const [toast, setToast] = useState({
    show: false,
    message: '',
    type: 'info'
  });

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
  };

  const closeToast = () => {
    setToast(prev => ({ ...prev, show: false }));
  };

  // Sync routing state with browser history events
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const setPath = (path) => {
    window.history.pushState(null, '', path);
    setCurrentPath(path);
  };

  // Helper to extract id from pathname (e.g. /property/abc-123)
  const getPropertyIdFromPath = (path) => {
    const parts = path.split('/');
    if (parts[1] === 'property' && parts[2]) {
      return parts[2];
    }
    return null;
  };

  // Basic client side routing engine
  const renderPage = () => {
    if (currentPath === '/') {
      return <Home setPath={setPath} setSelectedPropertyId={setSelectedPropertyId} />;
    }
    if (currentPath === '/login') {
      return <Login setPath={setPath} showToast={showToast} />;
    }
    if (currentPath === '/register') {
      return <Register setPath={setPath} showToast={showToast} />;
    }
    if (currentPath === '/dashboard') {
      return (
        <ProtectedRoute setPath={setPath}>
          <Dashboard setPath={setPath} setSelectedPropertyId={setSelectedPropertyId} showToast={showToast} />
        </ProtectedRoute>
      );
    }
    if (currentPath === '/profile') {
      return (
        <ProtectedRoute setPath={setPath}>
          <Profile showToast={showToast} />
        </ProtectedRoute>
      );
    }

    const pathPropertyId = getPropertyIdFromPath(currentPath);
    if (pathPropertyId) {
      return <PropertyDetail propertyId={selectedPropertyId || pathPropertyId} setPath={setPath} />;
    }

    // 404 Fallback
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '14px' }}>404 - Page Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>The page you are looking for does not exist.</p>
        <button onClick={() => setPath('/')} className="btn btn-primary">Go to Home Feed</button>
      </div>
    );
  };

  return (
    <AuthProvider>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-main)' }}>
        
        {/* Navigation Header */}
        <Navbar currentPath={currentPath} setPath={setPath} />

        {/* Dynamic Page content */}
        <div style={{ flex: 1 }}>
          {renderPage()}
        </div>

        {/* Global Footer */}
        <footer style={{
          background: 'rgba(16, 20, 30, 0.5)',
          borderTop: '1px solid var(--border-color)',
          padding: '28px 24px',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)'
        }}>
          <p>© {new Date().getFullYear()} PropSpace Marketplace. All rights reserved.</p>
          <p style={{ marginTop: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Developed using React, Node.js Express, and flexible dual-mode database layers.
          </p>
        </footer>

        {/* Floating Toast Notification alerts */}
        {toast.show && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={closeToast} 
          />
        )}
      </div>
    </AuthProvider>
  );
}

export default App;
