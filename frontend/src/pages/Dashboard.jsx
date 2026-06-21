import React, { useState, useEffect } from 'react';
import { api } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PropertyCard } from '../components/PropertyCard.jsx';
import { ListingModal } from '../components/ListingModal.jsx';
import { PlusCircle, Building2, Trash2, X, AlertCircle } from 'lucide-react';

export const Dashboard = ({ setPath, setSelectedPropertyId, showToast }) => {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  
  // Delete Dialog State
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const fetchMyProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get('/properties/my');
      setProperties(data);
    } catch (err) {
      console.error('Failed fetching user listings:', err);
      setError('Could not retrieve your listings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);

  const handleCreateOpen = () => {
    setEditingProperty(null);
    setModalOpen(true);
  };

  const handleEditOpen = (property) => {
    setEditingProperty(property);
    setModalOpen(true);
  };

  const handleSaveListing = async (formData) => {
    try {
      if (editingProperty) {
        // Update Operation
        const updated = await api.put(`/properties/${editingProperty._id}`, formData);
        showToast('Property listing updated successfully!', 'success');
        setProperties(prev => prev.map(p => p._id === updated._id ? updated : p));
      } else {
        // Create Operation
        const created = await api.post('/properties', formData);
        showToast('Property listing created successfully!', 'success');
        setProperties(prev => [created, ...prev]);
      }
    } catch (err) {
      console.error('Failed saving property:', err);
      showToast(err.message || 'Error saving listing details.', 'error');
      throw err;
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTargetId) return;

    try {
      await api.delete(`/properties/${deleteTargetId}`);
      showToast('Property listing permanently deleted.', 'success');
      setProperties(prev => prev.filter(p => p._id !== deleteTargetId));
    } catch (err) {
      console.error('Failed deleting property:', err);
      showToast(err.message || 'Error deleting listing.', 'error');
    } finally {
      setDeleteTargetId(null);
    }
  };

  const handlePropertyClick = (id) => {
    setSelectedPropertyId(id);
    setPath(`/property/${id}`);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '40px 24px 80px 24px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Dashboard Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Manage My Listings</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
            Welcome back, <strong style={{color: '#fff'}}>{user?.name}</strong>. Create, update, and manage your listed portfolios.
          </p>
        </div>

        <button 
          onClick={handleCreateOpen}
          className="btn btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <PlusCircle size={18} /> Add New Property
        </button>
      </div>

      {/* Main dashboard feed */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '300px', gap: '16px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(139, 92, 246, 0.1)',
            borderTopColor: 'var(--primary)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Loading your property listings...</p>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', gap: '14px', border: '1px solid rgba(239,68,68,0.2)' }}>
          <AlertCircle size={40} color="var(--danger)" />
          <h3 style={{ fontSize: '1.2rem', color: '#fca5a5' }}>Failed to Load Data</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{error}</p>
          <button onClick={fetchMyProperties} className="btn btn-secondary btn-sm" style={{ marginTop: '8px' }}>
            Try Again
          </button>
        </div>
      ) : properties.length === 0 ? (
        <div className="glass-panel empty-state" style={{ padding: '80px 24px' }}>
          <Building2 size={54} className="empty-state-icon" style={{ color: 'var(--text-muted)' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '8px' }}>You haven't listed any properties yet</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '380px', margin: '0 auto 20px auto' }}>
            Start showcasing your apartments, houses, or studio rentals. Click the button below to add your first listing.
          </p>
          <button onClick={handleCreateOpen} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <PlusCircle size={14} /> Add My First Property
          </button>
        </div>
      ) : (
        <div className="grid-listings">
          {properties.map(property => (
            <PropertyCard 
              key={property._id} 
              property={property} 
              showActions={true}
              onEdit={() => handleEditOpen(property)}
              onDelete={() => setDeleteTargetId(property._id)}
              onClick={() => handlePropertyClick(property._id)}
            />
          ))}
        </div>
      )}

      {/* Creation / Editing Modal */}
      <ListingModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveListing}
        property={editingProperty}
      />

      {/* Custom Delete Confirmation Modal */}
      {deleteTargetId && (
        <div className="backdrop">
          <div 
            className="glass-panel" 
            style={{
              width: '90%',
              maxWidth: '440px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              animation: 'popIn 0.2s ease-out'
            }}
          >
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes popIn {
                from { transform: scale(0.95); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
              }
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--danger)'
              }}>
                <Trash2 size={18} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Confirm Deletion</h3>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Are you sure you want to permanently remove this property listing from the marketplace? This action cannot be undone.
            </p>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '6px' }}>
              <button 
                onClick={() => setDeleteTargetId(null)} 
                className="btn btn-secondary btn-sm"
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteConfirm} 
                className="btn btn-danger btn-sm"
              >
                Delete Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
