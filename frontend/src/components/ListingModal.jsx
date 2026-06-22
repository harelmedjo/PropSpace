import React, { useState, useEffect } from 'react';
import { X, Save, Image, MapPin, Building } from 'lucide-react';

export const ListingModal = ({ isOpen, onClose, onSave, property = null }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: { city: '', country: '' },
    type: 'Apartment',
    imageUrls: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load property data if editing
  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title || '',
        description: property.description || '',
        price: property.price || '',
        location: {
          city: property.location?.city || '',
          country: property.location?.country || ''
        },
        type: property.type || 'Apartment',
        imageUrls: property.imageUrls ? property.imageUrls.join(', ') : ''
      });
    } else {
      // Clear data for creation
      setFormData({
        title: '',
        description: '',
        price: '',
        location: { city: '', country: '' },
        type: 'Apartment',
        imageUrls: ''
      });
    }
    setErrors({});
  }, [property, isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleLocationChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        [name]: value
      }
    }));
    // Clear validation error when typing
    if (errors[`location.${name}`]) {
      setErrors(prev => ({ ...prev, [`location.${name}`]: null }));
    }
  };

  // Form Validation pipeline
  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 5) {
      newErrors.title = 'Title must be at least 5 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (formData.price === '') {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || Number(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    if (!formData.location.city.trim()) {
      newErrors['location.city'] = 'City is required';
    }

    if (!formData.location.country.trim()) {
      newErrors['location.country'] = 'Country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // Split comma separated image URLs
      const imgArray = formData.imageUrls
        ? formData.imageUrls.split(',').map(url => url.trim()).filter(url => url.length > 0)
        : [];

      const payload = {
        ...formData,
        price: Number(formData.price),
        imageUrls: imgArray
      };

      await onSave(payload);
      onClose();
    } catch (error) {
      setErrors(prev => ({ ...prev, submit: error.message }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="backdrop">
      <div 
        className="glass-panel" 
        style={{
          width: '90%',
          maxWidth: '620px',
          maxHeight: '90vh',
          overflowY: 'auto',
          animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: '28px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}} />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>
            {property ? 'Edit Property Listing' : 'Create Property Listing'}
          </h2>
          <button 
            onClick={onClose}
            style={{
              padding: '6px',
              borderRadius: '6px',
              background: 'rgba(255,255,255,0.04)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Error notification */}
        {errors.submit && (
          <div style={{ padding: '12px 16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#fca5a5', fontSize: '0.85rem' }}>
            {errors.submit}
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Title */}
          <div className="form-group">
            <label className="form-label">Property Title</label>
            <input 
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g. Luxurious 2-Bedroom Condo with Sky Deck"
              className="form-input"
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Detailed description of the listing (spaces, features, neighborhood...)"
              className="form-input"
              style={{ minHeight: '100px', resize: 'vertical' }}
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          {/* Pricing & Property Type */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                Monthly Price (FCFA)
              </label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Price"
                  className="form-input"
                  min="0"
                />
              </div>
              {errors.price && <span className="form-error">{errors.price}</span>}
            </div>

            <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
              <label className="form-label">Property Type</label>
              <select 
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="form-input"
                style={{ background: '#10141e', cursor: 'pointer' }}
              >
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
                <option value="Studio">Studio</option>
              </select>
            </div>
          </div>

          {/* Location Fields */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
              <label className="form-label">City</label>
              <input 
                type="text"
                name="city"
                value={formData.location.city}
                onChange={handleLocationChange}
                placeholder="e.g. Paris"
                className="form-input"
              />
              {errors['location.city'] && <span className="form-error">{errors['location.city']}</span>}
            </div>

            <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
              <label className="form-label">Country</label>
              <input 
                type="text"
                name="country"
                value={formData.location.country}
                onChange={handleLocationChange}
                placeholder="e.g. France"
                className="form-input"
              />
              {errors['location.country'] && <span className="form-error">{errors['location.country']}</span>}
            </div>
          </div>

          {/* Image URLs */}
          <div className="form-group">
            <label className="form-label">Image Link URL(s)</label>
            <input 
              type="text"
              name="imageUrls"
              value={formData.imageUrls}
              onChange={handleInputChange}
              placeholder="Paste image URLs separated by commas (e.g. http://site.com/1.jpg, http://site.com/2.jpg)"
              className="form-input"
            />
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              Leave blank to auto-use premium placeholder architecture images.
            </span>
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '18px' }}>
            <button 
              type="button" 
              onClick={onClose} 
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
              style={{ minWidth: '130px' }}
            >
              {isSubmitting ? 'Saving...' : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Save size={16} /> Save Listing
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
