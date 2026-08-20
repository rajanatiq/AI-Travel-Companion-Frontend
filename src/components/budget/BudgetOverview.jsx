import React from 'react';
import { DollarSign, TrendingUp, PieChart, AlertTriangle, ShieldCheck } from 'lucide-react';

export function BudgetOverview({ summary, onLogExpense }) {
  if (!summary) return null;

  const {
    budget_total = 0,
    spent = 0,
    remaining = 0,
    percent_spent = 0,
    daily_budget = 0,
    daily_spent = 0,
    daily_remaining = 0,
    category_breakdown = {}
  } = summary;

  const isOverBudget = remaining < 0;
  const isNearLimit = percent_spent > 85;

  return (
    <div>
      {/* Top Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Total Budget</span>
            <DollarSign size={18} color="var(--accent-sunset)" />
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '6px', fontFamily: 'Outfit, sans-serif' }}>
            ${Number(budget_total).toFixed(2)}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Allocated funds in SQL</div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Total Expended</span>
            <TrendingUp size={18} color="#f87171" />
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, color: isOverBudget ? '#fb7185' : 'var(--text-dark)', marginTop: '6px', fontFamily: 'Outfit, sans-serif' }}>
            ${Number(spent).toFixed(2)}
          </div>
          <div style={{ fontSize: '0.75rem', color: isNearLimit ? '#fbbf24' : 'var(--text-muted)', marginTop: '4px' }}>
            {percent_spent}% of allocated funds
          </div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Remaining Funds</span>
            <PieChart size={18} color="var(--accent-emerald-light)" />
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, color: remaining >= 0 ? 'var(--accent-emerald-light)' : '#fb7185', marginTop: '6px', fontFamily: 'Outfit, sans-serif' }}>
            ${Number(remaining).toFixed(2)}
          </div>
          <div style={{ fontSize: '0.75rem', color: remaining >= 0 ? 'var(--accent-emerald-light)' : '#fb7185', marginTop: '4px' }}>
            {remaining >= 0 ? 'Within target budget' : 'Exceeded budget limit'}
          </div>
        </div>

        <div className="stat-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span>Daily Remaining</span>
            <DollarSign size={18} color="var(--accent-sand)" />
          </div>
          <div style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '6px', fontFamily: 'Outfit, sans-serif' }}>
            ${Number(daily_remaining).toFixed(2)}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Target allowance: ${Number(daily_budget).toFixed(2)}/day
          </div>
        </div>
      </div>

      {/* Visual Budget Progress Bar */}
      <div className="ticket-card" style={{ padding: '20px 24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--text-dark)' }}>Budget Gauge</span>
          <span style={{ fontWeight: 800, color: isNearLimit ? '#fb7185' : 'var(--accent-sunset)', fontFamily: 'Outfit, sans-serif' }}>{percent_spent}% Used</span>
        </div>
        <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
          <div 
            style={{ 
              width: `${Math.min(100, percent_spent)}%`, 
              height: '100%', 
              background: isNearLimit ? 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)' : 'linear-gradient(90deg, #ea580c 0%, #10b981 100%)',
              transition: 'width 0.5s ease'
            }} 
          />
        </div>
      </div>

      {/* Category Breakdown */}
      {Object.keys(category_breakdown).length > 0 && (
        <div className="ticket-card" style={{ padding: '20px 24px', marginBottom: '24px' }}>
          <h4 className="font-heading" style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '16px' }}>
            Category Outlay
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px' }}>
            {Object.entries(category_breakdown).map(([cat, amt]) => (
              <div key={cat} style={{ background: 'rgba(255,255,255,0.03)', padding: '12px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ textTransform: 'capitalize', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{cat}</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '4px', fontFamily: 'Outfit, sans-serif' }}>
                  ${Number(amt).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
