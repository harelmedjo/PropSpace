import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';

export const Toast = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} color="#10b981" />;
      case 'error':
        return <XCircle size={20} color="#ef4444" />;
      case 'warning':
        return <AlertTriangle size={20} color="#f59e0b" />;
      case 'info':
      default:
        return <Info size={20} color="#3b82f6" />;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case 'success':
        return 'rgba(16, 185, 129, 0.4)';
      case 'error':
        return 'rgba(239, 68, 68, 0.4)';
      case 'warning':
        return 'rgba(245, 158, 11, 0.4)';
      case 'info':
      default:
        return 'rgba(59, 130, 246, 0.4)';
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '14px 20px',
      background: 'rgba(21, 27, 39, 0.9)',
      backdropFilter: 'blur(12px)',
      border: '1px solid',
      borderColor: getBorderColor(),
      borderRadius: '10px',
      boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)',
      animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      maxWidth: '380px'
    }}>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slideUp {
          from { transform: translateY(100%) scale(0.9); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
      `}} />
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {getIcon()}
      </div>

      <div style={{ flex: 1, fontSize: '0.9rem', color: '#f8fafc', fontWeight: 500, lineHeight: 1.4 }}>
        {message}
      </div>

      <button 
        onClick={onClose}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#64748b',
          transition: 'color 0.2s',
          padding: '2px',
          borderRadius: '4px'
        }}
        onMouseEnter={(e) => e.target.style.color = '#f8fafc'}
        onMouseLeave={(e) => e.target.style.color = '#64748b'}
      >
        <X size={16} />
      </button>
    </div>
  );
};
