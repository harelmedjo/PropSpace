import React from 'react';
import { Search, MapPin, DollarSign, RefreshCw, SlidersHorizontal } from 'lucide-react';

export const FilterSidebar = ({ filters, onChange, onClear }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  const handleTypeSelect = (type) => {
    // Toggle type selection (All or specific type)
    const newValue = filters.type === type ? '' : type;
    onChange('type', newValue);
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
        <SlidersHorizontal size={18} color="var(--primary)" />
        <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>Filter Properties</h3>
        
        {(filters.city || filters.minPrice || filters.maxPrice || filters.type) && (
          <button 
            onClick={onClear}
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: 500,
              padding: '4px 8px',
              borderRadius: '6px',
              background: 'rgba(255,255,255,0.04)'
            }}
            onMouseEnter={(e) => e.target.style.color = '#fff'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            <RefreshCw size={10} /> Reset
          </button>
        )}
      </div>

      {/* City Search */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <MapPin size={14} /> City Location
        </label>
        <div style={{ position: 'relative' }}>
          <input 
            type="text"
            name="city"
            value={filters.city || ''}
            onChange={handleInputChange}
            placeholder="e.g. Paris, New York..."
            className="form-input"
            style={{ paddingLeft: '40px' }}
          />
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </div>

      {/* Property Type Tags */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label className="form-label">Property Type</label>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['Apartment', 'House', 'Studio'].map((t) => {
            const isSelected = filters.type === t;
            return (
              <button
                key={t}
                onClick={() => handleTypeSelect(t)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '30px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: isSelected ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.03)',
                  border: '1px solid',
                  borderColor: isSelected ? 'rgba(139, 92, 246, 0.4)' : 'var(--border-color)',
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  boxShadow: isSelected ? '0 4px 10px 0 rgba(139, 92, 246, 0.2)' : 'none'
                }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <DollarSign size={14} /> Price Range (Monthly)
        </label>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <input 
              type="number"
              name="minPrice"
              value={filters.minPrice || ''}
              onChange={handleInputChange}
              placeholder="Min ($)"
              className="form-input"
              style={{ paddingLeft: '14px', fontSize: '0.85rem' }}
              min="0"
            />
          </div>
          
          <span style={{ color: 'var(--text-muted)' }}>—</span>

          <div style={{ position: 'relative', flex: 1 }}>
            <input 
              type="number"
              name="maxPrice"
              value={filters.maxPrice || ''}
              onChange={handleInputChange}
              placeholder="Max ($)"
              className="form-input"
              style={{ paddingLeft: '14px', fontSize: '0.85rem' }}
              min="0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
