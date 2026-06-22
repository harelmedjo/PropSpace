import React, { useState, useEffect } from 'react';
import { api } from '../utils/api.js';
import { FilterSidebar } from '../components/FilterSidebar.jsx';
import { PropertyCard } from '../components/PropertyCard.jsx';
import { Home as HomeIcon, AlertCircle, Building2 } from 'lucide-react';

export const Home = ({ setPath, setSelectedPropertyId }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    city: '',
    type: '',
    minPrice: '',
    maxPrice: ''
  });

  // Debounced search trigger for input changes
  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const queryParams = new URLSearchParams();
        if (filters.city) queryParams.append('city', filters.city);
        if (filters.type) queryParams.append('type', filters.type);
        if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
        if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);

        const data = await api.get(`/properties?${queryParams.toString()}`);
        setProperties(data);
      } catch (err) {
        console.error('Failed fetching listings:', err);
        setError('Could not load property listings. Please check your network connection.');
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchProperties();
    }, 400); // 400ms debounce on keypresses

    return () => clearTimeout(delayDebounceFn);
  }, [filters]);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      city: '',
      type: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  const handlePropertyClick = (id) => {
    setSelectedPropertyId(id);
    setPath(`/property/${id}`);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px', paddingBottom: '80px' }}>
      {/* Premium Hero Header Section */}
      <header style={{
        background: 'linear-gradient(rgba(4, 28, 38, 0.45), rgba(4, 28, 38, 0.95)), url("https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '80px 24px',
        textAlign: 'center',
        borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: 'inset 0 -100px 100px -100px rgba(0,0,0,0.8)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-1px' }}>
            Discover Your <span className="gradient-text">Perfect Space</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Real-time property updates, secure verified listings, and direct client dashboard tools. Find your new home today.
          </p>
        </div>
      </header>

      {/* Main Grid View */}
      <main style={{
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        padding: '0 24px',
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '30px',
      }} className="main-content-layout">
        
        {/* Left Side Filter Panel */}
        <section style={{ width: '100%' }}>
          <FilterSidebar 
            filters={filters} 
            onChange={handleFilterChange} 
            onClear={handleClearFilters} 
          />
        </section>

        {/* Right Side Feed listings */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Building2 size={20} color="var(--primary)" /> Available Properties
            </h2>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Showing {properties.length} listing{properties.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Async UX State Handlers (Loading, Errors, Empty) */}
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '300px', gap: '16px' }}>
              <div style={{
                width: '48px',
                height: '48px',
                border: '4px solid rgba(139, 92, 246, 0.1)',
                borderTopColor: 'var(--primary)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Loading verified properties...</p>
            </div>
          ) : error ? (
            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', gap: '14px', border: '1px solid rgba(239,68,68,0.2)' }}>
              <AlertCircle size={40} color="var(--danger)" />
              <h3 style={{ fontSize: '1.2rem', color: '#fca5a5' }}>Network Error Occurred</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '400px', textAlign: 'center' }}>{error}</p>
              <button onClick={() => setFilters({...filters})} className="btn btn-secondary btn-sm" style={{ marginTop: '8px' }}>
                Retry Load
              </button>
            </div>
          ) : properties.length === 0 ? (
            <div className="glass-panel empty-state" style={{ padding: '60px 24px' }}>
              <Building2 size={48} className="empty-state-icon" style={{ color: 'var(--text-muted)' }} />
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '8px' }}>No Listings Found</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '360px', margin: '0 auto 18px auto' }}>
                We couldn't find any listings matching your search filter parameters. Try clearing your settings or searching another city.
              </p>
              <button onClick={handleClearFilters} className="btn btn-primary btn-sm">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid-listings">
              {properties.map(property => (
                <PropertyCard 
                  key={property._id} 
                  property={property} 
                  onClick={() => handlePropertyClick(property._id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (min-width: 1024px) {
          .main-content-layout {
            grid-template-columns: 300px 1fr !important;
          }
        }
      `}} />
    </div>
  );
};
