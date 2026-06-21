import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { User, Lock, Save, Key, ShieldCheck, AlertCircle } from 'lucide-react';

export const Profile = ({ showToast }) => {
  const { user, updateProfile, changePassword } = useAuth();
  
  // Profile State
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    avatar: user?.avatar || ''
  });
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);

  // Security State (Password update)
  const [securityData, setSecurityData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [securityLoading, setSecurityLoading] = useState(false);
  const [securityErrors, setSecurityErrors] = useState({});

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
    if (profileError) setProfileError(null);
  };

  const handleSecurityChange = (e) => {
    const { name, value } = e.target;
    setSecurityData(prev => ({ ...prev, [name]: value }));
    if (securityErrors[name] || securityErrors.submit) {
      setSecurityErrors(prev => ({ ...prev, [name]: null, submit: null }));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (!profileData.name.trim()) {
      setProfileError('Display name is required');
      return;
    }

    setProfileLoading(true);
    setProfileError(null);
    try {
      await updateProfile({
        name: profileData.name.trim(),
        phone: profileData.phone.trim(),
        avatar: profileData.avatar.trim()
      });
      showToast('Profile credentials updated successfully!', 'success');
    } catch (err) {
      console.error('Update profile failed:', err);
      setProfileError(err.message || 'Failed updating profile.');
      showToast('Profile update failed.', 'error');
    } finally {
      setProfileLoading(false);
    }
  };

  const validateSecurityForm = () => {
    const errors = {};
    if (!securityData.oldPassword) {
      errors.oldPassword = 'Old password is required';
    }
    if (!securityData.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (securityData.newPassword.length < 6) {
      errors.newPassword = 'Password must be at least 6 characters';
    }
    if (securityData.newPassword !== securityData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    setSecurityErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSecuritySubmit = async (e) => {
    e.preventDefault();
    if (!validateSecurityForm()) return;

    setSecurityLoading(true);
    try {
      await changePassword(securityData.oldPassword, securityData.newPassword);
      showToast('Password updated securely!', 'success');
      // Reset security fields
      setSecurityData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (err) {
      console.error('Change password failed:', err);
      setSecurityErrors({ submit: err.message || 'Incorrect old password or request error.' });
      showToast('Security adjustment failed.', 'error');
    } finally {
      setSecurityLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', width: '100%', margin: '0 auto', padding: '40px 24px 80px 24px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Page Title */}
      <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Account Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '4px' }}>
          Configure your personal listings credentials and manage security adjustments.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '30px',
      }} className="profile-layout">
        
        {/* Left Side: Profile settings */}
        <section className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
            <User size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Personal Information</h3>
          </div>

          {profileError && (
            <div style={{ padding: '12px 16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#fca5a5', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={16} /> {profileError}
            </div>
          )}

          <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Username (Read Only) */}
            <div className="form-group">
              <label className="form-label">Username (Permanent)</label>
              <input 
                type="text"
                value={user?.username || ''}
                disabled
                className="form-input"
                style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', cursor: 'not-allowed' }}
              />
            </div>

            {/* Email (Read Only) */}
            <div className="form-group">
              <label className="form-label">Registered Email</label>
              <input 
                type="text"
                value={user?.email || ''}
                disabled
                className="form-input"
                style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', cursor: 'not-allowed' }}
              />
            </div>

            {/* Display Name */}
            <div className="form-group">
              <label className="form-label">Display Name</label>
              <input 
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                placeholder="Full Name"
                className="form-input"
              />
            </div>

            {/* Contact Phone */}
            <div className="form-group">
              <label className="form-label">Contact Phone Number</label>
              <input 
                type="text"
                name="phone"
                value={profileData.phone}
                onChange={handleProfileChange}
                placeholder="e.g. +1 (555) 019-2834"
                className="form-input"
              />
            </div>

            {/* Avatar Link */}
            <div className="form-group">
              <label className="form-label">Avatar Image URL</label>
              <input 
                type="text"
                name="avatar"
                value={profileData.avatar}
                onChange={handleProfileChange}
                placeholder="Link to avatar image (https://...)"
                className="form-input"
              />
            </div>

            {/* Save Button */}
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={profileLoading}
              style={{ alignSelf: 'flex-start', marginTop: '8px', minWidth: '160px' }}
            >
              {profileLoading ? 'Saving...' : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Save size={16} /> Save Changes
                </span>
              )}
            </button>
          </form>
        </section>

        {/* Right Side: Security password adjustments */}
        <section className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '14px' }}>
            <Lock size={20} color="var(--secondary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Security Settings</h3>
          </div>

          {securityErrors.submit && (
            <div style={{ padding: '12px 16px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#fca5a5', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertCircle size={16} /> {securityErrors.submit}
            </div>
          )}

          <form onSubmit={handleSecuritySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Old Password */}
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input 
                type="password"
                name="oldPassword"
                value={securityData.oldPassword}
                onChange={handleSecurityChange}
                placeholder="••••••••"
                className="form-input"
              />
              {securityErrors.oldPassword && <span className="form-error">{securityErrors.oldPassword}</span>}
            </div>

            {/* New Password */}
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input 
                type="password"
                name="newPassword"
                value={securityData.newPassword}
                onChange={handleSecurityChange}
                placeholder="At least 6 characters"
                className="form-input"
              />
              {securityErrors.newPassword && <span className="form-error">{securityErrors.newPassword}</span>}
            </div>

            {/* Confirm New Password */}
            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input 
                type="password"
                name="confirmPassword"
                value={securityData.confirmPassword}
                onChange={handleSecurityChange}
                placeholder="Match new password"
                className="form-input"
              />
              {securityErrors.confirmPassword && <span className="form-error">{securityErrors.confirmPassword}</span>}
            </div>

            {/* Update Password Button */}
            <button 
              type="submit" 
              className="btn btn-secondary"
              disabled={securityLoading}
              style={{
                alignSelf: 'flex-start',
                marginTop: '8px',
                minWidth: '180px',
                background: 'rgba(236, 72, 153, 0.1)',
                border: '1px solid rgba(236, 72, 153, 0.3)',
                color: '#f472b6'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--secondary)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(236, 72, 153, 0.1)';
                e.currentTarget.style.color = '#f472b6';
              }}
            >
              {securityLoading ? 'Updating...' : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Key size={16} /> Update Password
                </span>
              )}
            </button>
          </form>
        </section>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 900px) {
          .profile-layout {
            grid-template-columns: 1.2fr 1fr !important;
          }
        }
      `}} />
    </div>
  );
};
