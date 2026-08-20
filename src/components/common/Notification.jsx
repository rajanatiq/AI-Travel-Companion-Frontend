import React from 'react';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export function NotificationContainer({ notifications }) {
  if (!notifications || notifications.length === 0) return null;

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 200, display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {notifications.map(n => (
        <div 
          key={n.id}
          style={{
            background: n.type === 'error' ? 'rgba(244, 63, 94, 0.95)' : (n.type === 'success' ? 'rgba(16, 185, 129, 0.95)' : 'rgba(15, 23, 42, 0.95)'),
            color: 'var(--text-dark)',
            padding: '12px 18px',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.9rem',
            fontWeight: 500,
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          {n.type === 'success' && <CheckCircle2 size={18} />}
          {n.type === 'error' && <AlertCircle size={18} />}
          {n.type === 'info' && <Info size={18} />}
          <span>{n.message}</span>
        </div>
      ))}
    </div>
  );
}
