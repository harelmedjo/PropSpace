import React from 'react';
import { MapPin, DollarSign, Building, Edit2, Trash2 } from 'lucide-react';

export const PropertyCard = ({ property, onEdit, onDelete, showActions = false, onClick }) => {
  const { title, price, location, type, imageUrls, author } = property;
  
  // Default image if none provided
  const mainImage = imageUrls && imageUrls.length > 0 
    ? imageUrls[0] 
    : 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80';

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getTypeBadge = (pType) => {
    switch (pType) {
      case 'Apartment':
        return <span className="badge badge-primary"><Building size={12} style={{marginRight: '3px'}}/> Apartment</span>;
      case 'House':
        return <span className="badge badge-secondary"><Building size={12} style={{marginRight: '3px'}}/> House</span>;
      case 'Studio':
      default:
        return <span className="badge" style={{background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.3)'}}><Building size={12} style={{marginRight: '3px'}}/> Studio</span>;
    }
  };

  return (
    <div 
      className="glass-panel animate-fade-in"
      style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s',
        height: '100%',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.borderColor = 'var(--primary)';
        e.currentTarget.style.boxShadow = '0 12px 30px -5px rgba(139, 92, 246, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-color)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
      onClick={onClick}
    >
      {/* Property Image */}
      <div style={{ position: 'relative', width: '100%', paddingBottom: '60%', overflow: 'hidden' }}>
        <img 
          src={mainImage} 
          alt={title}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80';
          }}
        />
        {/* Price Tag Overlay */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '12px',
          background: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(6px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '6px 12px',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.85rem', color: '#10b981', marginRight: '2px' }}>$</span>
          {Number(price).toLocaleString()}
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginLeft: '4px', fontWeight: 500 }}>/mo</span>
        </div>

        {/* Type Badge Overlay */}
        <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
          {getTypeBadge(type)}
        </div>
      </div>

      {/* Property Details */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, gap: '12px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', lineBreak: 'anywhere' }}>
          {title}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <MapPin size={14} color="var(--primary)" />
          <span>{location.city}, {location.country}</span>
        </div>

        {/* Separator line */}
        <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px 0' }} />

        {/* Author Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          {author ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <img 
                src={author.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&h=60'} 
                alt={author.name}
                style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>{author.name}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Listing Agent</span>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unknown Agent</span>
            </div>
          )}

          {/* Action buttons (Edit & Delete for Dashboard view) */}
          {showActions && (
            <div style={{ display: 'flex', gap: '6px' }} onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={onEdit}
                style={{
                  padding: '6px',
                  borderRadius: '6px',
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  color: '#a78bfa',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--primary)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                  e.currentTarget.style.color = '#a78bfa';
                }}
                title="Edit Listing"
              >
                <Edit2 size={13} />
              </button>
              
              <button 
                onClick={onDelete}
                style={{
                  padding: '6px',
                  borderRadius: '6px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  color: '#fca5a5',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--danger)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                  e.currentTarget.style.color = '#fca5a5';
                }}
                title="Delete Listing"
              >
                <Trash2 size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
