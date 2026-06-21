import React, { useState, useEffect } from 'react';
import { api } from '../utils/api.js';
import { ArrowLeft, MapPin, Building, Calendar, Mail, Phone, MessageSquare, AlertCircle } from 'lucide-react';

export const PropertyDetail = ({ propertyId, setPath }) => {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPropertyDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.get(`/properties/${propertyId}`);
        setProperty(data);
      } catch (err) {
        console.error('Failed fetching property details:', err);
        setError(err.message || 'The property listing you are trying to view does not exist.');
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchPropertyDetail();
    }
  }, [propertyId]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', gap: '16px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid rgba(139, 92, 246, 0.1)',
          borderTopColor: 'var(--primary)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ color: 'var(--text-secondary)' }}>Retrieving listing details...</p>
        <style dangerouslySetInnerHTML={{__html: `@keyframes spin { to { transform: rotate(360deg); } }`}} />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div style={{ maxWidth: '600px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', border: '1px solid rgba(239,68,68,0.2)' }}>
          <AlertCircle size={48} color="var(--danger)" />
          <h2 style={{ fontSize: '1.4rem', color: '#fca5a5' }}>Listing Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{error || 'This listing may have been permanently deleted by the author.'}</p>
          <button onClick={() => setPath('/')} className="btn btn-primary btn-sm" style={{ marginTop: '10px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <ArrowLeft size={14} /> Back to Search Feed
          </button>
        </div>
      </div>
    );
  }

  const { title, description, price, location, type, imageUrls, author, createdAt } = property;
  
  const mainImage = imageUrls && imageUrls.length > 0 
    ? imageUrls[0] 
    : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80';

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '30px 24px 80px 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Back Navigation */}
      <div>
        <button 
          onClick={() => window.history.back()}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            fontWeight: 500,
            cursor: 'pointer',
            padding: '6px 12px',
            borderRadius: '6px',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border-color)',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-secondary)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
          }}
        >
          <ArrowLeft size={16} /> Back to Listings
        </button>
      </div>

      {/* Main Banner Image */}
      <div style={{
        width: '100%',
        height: '420px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        position: 'relative'
      }}>
        <img 
          src={mainImage} 
          alt={title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80';
          }}
        />
        {/* Banner Overlays */}
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '8px 16px',
          borderRadius: '30px',
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <Building size={14} color="var(--primary)" /> {type}
        </div>
      </div>

      {/* Grid Layout Detail / Sidebar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '30px',
        marginTop: '10px'
      }} className="detail-layout">
        
        {/* Left Column: Property Specifics */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Header info */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, lineBreak: 'anywhere' }}>{title}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.95rem' }}>
                  <MapPin size={16} color="var(--primary)" />
                  <span>{location.city}, {location.country}</span>
                </div>
              </div>
              
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 600 }}>MONTHLY RENT</span>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '-4px' }}>
                  {formatPrice(price)}
                </h2>
              </div>
            </div>

            <div style={{ height: '1px', background: 'var(--border-color)', margin: '10px 0' }} />

            {/* Sub-info tags */}
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <Calendar size={16} color="var(--primary)" />
                <span>Listed on {formatDate(createdAt)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <Building size={16} color="var(--primary)" />
                <span>Property Category: {type}</span>
              </div>
            </div>

            {/* Description */}
            <div style={{ marginTop: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '10px' }}>About This Space</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, whiteSpace: 'pre-wrap', lineBreak: 'anywhere' }}>
                {description}
              </p>
            </div>
          </div>
        </main>

        {/* Right Column: Listing Agent Reference Contact Card */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              Listing Representative
            </h3>

            {author ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Agent Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img 
                    src={author.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120'} 
                    alt={author.name}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--primary)'
                    }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>{author.name}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>@{author.username}</span>
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.15)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                    <Mail size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <a href={`mailto:${author.email}`} style={{ color: 'var(--text-secondary)', textDecoration: 'underline', lineBreak: 'anywhere' }}>
                      {author.email}
                    </a>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem' }}>
                    <Phone size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {author.phone || 'No phone number listed'}
                    </span>
                  </div>
                </div>

                {/* Action button */}
                <a 
                  href={`mailto:${author.email}?subject=Inquiry regarding: ${encodeURIComponent(title)}`}
                  className="btn btn-primary"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <MessageSquare size={16} /> Contact Representative
                </a>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-muted)' }}>
                <p>Listing representative details are unavailable.</p>
              </div>
            )}
          </div>
        </aside>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 900px) {
          .detail-layout {
            grid-template-columns: 2fr 1.1fr !important;
          }
        }
      `}} />
    </div>
  );
};
