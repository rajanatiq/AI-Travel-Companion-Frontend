import React from 'react';
import { Trash2, DollarSign, Tag, Calendar, Receipt } from 'lucide-react';

export function ExpenseList({ expenses, onDelete }) {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="ticket-card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <Receipt size={36} color="var(--accent-terracotta)" style={{ margin: '0 auto 10px auto', opacity: 0.8 }} />
        <div>No expenses recorded yet. Log your first expense above or offline!</div>
      </div>
    );
  }

  return (
    <div className="ticket-card" style={{ overflow: 'hidden' }}>
      <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 800, fontSize: '1.05rem', fontFamily: 'Outfit, sans-serif', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Expedition Expense Ledger ({expenses.length})</span>
        <span className="stamp-badge stamp-verified">LEDGER VERIFIED</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {expenses.map((e, idx) => (
          <div 
            key={e.id || idx}
            style={{
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: idx < expenses.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              background: idx % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge badge-category" style={{ fontSize: '0.725rem' }}>{e.category}</span>
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-dark)' }}>{e.note || `${e.category} payment`}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                {e.logged_at ? new Date(e.logged_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recently'}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f43f5e', fontFamily: 'Outfit, sans-serif' }}>
                -${Number(e.amount).toFixed(2)} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{e.currency}</span>
              </span>
              {e.id && onDelete && (
                <button 
                  className="btn btn-danger btn-sm" 
                  onClick={() => onDelete(e.id)}
                  style={{ padding: '6px 9px' }}
                  title="Delete expense"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
