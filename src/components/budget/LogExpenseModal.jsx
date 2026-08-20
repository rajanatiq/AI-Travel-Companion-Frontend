import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../api/client';
import { useTravel } from '../../context/TravelContext';

export function LogExpenseModal({ isOpen, onClose, tripId, onLogged }) {
  const { addNotification, queueOfflineExpense } = useTravel();
  const [category, setCategory] = useState('meals');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;

    setLoading(true);
    const payload = {
      category,
      amount: Number(amount),
      currency: currency.toUpperCase(),
      note: note || undefined,
      logged_at: new Date().toISOString()
    };

    try {
      await api.expenses.log(tripId, payload);
      addNotification('Expense logged to SQL Server!', 'success');
      onClose();
      if (onLogged) onLogged();
    } catch (err) {
      // Network failed or offline: queue locally!
      queueOfflineExpense(tripId, payload);
      onClose();
      if (onLogged) onLogged();
    } finally {
      setLoading(false);
      setAmount('');
      setNote('');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log Travel Expense" subtitle="Track meal, transport, or activity spending">
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '14px' }}>
          <div className="form-group">
            <label className="form-label">Amount</label>
            <input 
              type="number" 
              step="0.01" 
              min="0.01"
              className="form-input" 
              placeholder="0.00" 
              value={amount}
              onChange={e => setAmount(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label className="form-label">Currency</label>
            <select className="form-input" value={currency} onChange={e => setCurrency(e.target.value)}>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="JPY">JPY (¥)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Expense Category</label>
          <select className="form-input" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="meals">🍜 Meals & Food</option>
            <option value="transport">🚕 Transport & Taxis</option>
            <option value="activity">🎟️ Activities & Tickets</option>
            <option value="accommodation">🏨 Accommodation</option>
            <option value="shopping">🛍️ Shopping</option>
            <option value="other">📦 Other</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Description / Note</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g. Ramen dinner at Shinjuku" 
            value={note}
            onChange={e => setNote(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }} disabled={loading}>
          {loading ? "Recording..." : "Record Expense"}
        </button>
      </form>
    </Modal>
  );
}
