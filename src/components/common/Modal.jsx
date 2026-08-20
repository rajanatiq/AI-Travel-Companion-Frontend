import React from 'react';
import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = '580px' }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{
          padding: '22px 28px 18px',
          borderBottom: '1px solid var(--border-card)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
        }}>
          <div>
            <h3 className="font-heading" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
              {title}
            </h3>
            {subtitle && (
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.45 }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--bg-off)', border: '1px solid var(--border-card)',
              borderRadius: 8, width: 32, height: 32,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-muted)', cursor: 'pointer', flexShrink: 0,
              transition: 'var(--transition)',
            }}
          >
            <X size={16} />
          </button>
        </div>
        {/* Modal Body */}
        <div style={{ padding: '22px 28px 28px' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
