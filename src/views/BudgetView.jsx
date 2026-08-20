import React, { useState, useEffect } from 'react';
import { useTravel } from '../context/TravelContext';
import { BudgetOverview } from '../components/budget/BudgetOverview';
import { ExpenseList } from '../components/budget/ExpenseList';
import { LogExpenseModal } from '../components/budget/LogExpenseModal';
import { api } from '../api/client';
import { Plus, ArrowLeft, RefreshCw, WifiOff } from 'lucide-react';

export function BudgetView({ onBack }) {
  const { activeTrip, offlineQueue, syncOfflineQueue, addNotification } = useTravel();
  const [summary, setSummary] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadBudgetData = async () => {
    if (!activeTrip) return;
    setLoading(true);
    try {
      const [sumData, expData] = await Promise.all([
        api.expenses.getBudgetSummary(activeTrip.id),
        api.expenses.list(activeTrip.id)
      ]);
      setSummary(sumData);
      setExpenses(expData);
    } catch (e) {
      console.error('Failed to load budget data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBudgetData();
  }, [activeTrip]);

  const handleDeleteExpense = async (expId) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await api.expenses.delete(activeTrip.id, expId);
      addNotification('Expense deleted', 'info');
      loadBudgetData();
    } catch (e) {
      addNotification('Failed to delete expense', 'error');
    }
  };

  if (!activeTrip) {
    return (
      <div className="app-container">
        <div className="glass-panel" style={{ padding: '60px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>Please select a trip first to track its budget.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <button className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: '10px' }}>
            <ArrowLeft size={14} />
            <span>Back to Itinerary</span>
          </button>
          <h1 className="font-heading" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Budget & Expense Tracker
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Real-time spending analysis for {activeTrip.destination}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {offlineQueue.length > 0 && (
            <button 
              className="btn btn-secondary btn-sm" 
              onClick={syncOfflineQueue}
              style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.3)' }}
            >
              <WifiOff size={14} />
              <span>Sync {offlineQueue.length} Offline</span>
            </button>
          )}

          <button className="btn btn-primary" onClick={() => setIsLogModalOpen(true)}>
            <Plus size={16} />
            <span>Log Expense</span>
          </button>
        </div>
      </div>

      {/* Budget Overview Metrics */}
      <BudgetOverview summary={summary} onLogExpense={() => setIsLogModalOpen(true)} />

      {/* Expense History List */}
      <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />

      {/* Log Modal */}
      <LogExpenseModal 
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        tripId={activeTrip.id}
        onLogged={loadBudgetData}
      />
    </div>
  );
}
