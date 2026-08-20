import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../api/client';
import { useTravel } from '../../context/TravelContext';

export function AddActivityModal({ isOpen, onClose, tripId, dayIndex, onAdded }) {
  const { addNotification } = useTravel();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('culture');
  const [scheduledTime, setScheduledTime] = useState('15:00');
  const [durationMin, setDurationMin] = useState(60);
  const [estCost, setEstCost] = useState(25);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        day_index: dayIndex,
        order_index: 99,
        name,
        category,
        scheduled_time: scheduledTime,
        duration_min: Number(durationMin),
        est_cost: Number(estCost),
        crowd_level: 'medium',
        notes
      };
      await api.itinerary.addItem(tripId, payload);
      addNotification('Activity added to day schedule!', 'success');
      onClose();
      if (onAdded) onAdded();
    } catch (err) {
      addNotification('Failed to add activity', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Custom Activity" subtitle={`Insert custom spot for Day ${dayIndex + 1}`}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Activity / Place Name</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="e.g. Traditional Tea House" 
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-input" value={category} onChange={e => setCategory(e.target.value)}>
              <option value="culture">Culture</option>
              <option value="food">Food & Dining</option>
              <option value="history">History</option>
              <option value="nature">Nature</option>
              <option value="art">Art</option>
              <option value="adventure">Adventure</option>
              <option value="shopping">Shopping</option>
              <option value="nightlife">Nightlife</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Scheduled Time (HH:MM)</label>
            <input 
              type="time" 
              className="form-input" 
              value={scheduledTime}
              onChange={e => setScheduledTime(e.target.value)}
              required
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Duration (Minutes)</label>
            <input 
              type="number" 
              min="15" 
              max="360" 
              className="form-input" 
              value={durationMin}
              onChange={e => setDurationMin(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Est. Cost ($ USD)</label>
            <input 
              type="number" 
              min="0" 
              step="5"
              className="form-input" 
              value={estCost}
              onChange={e => setEstCost(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Notes & Booking Info</label>
          <textarea 
            className="form-input" 
            rows="3" 
            placeholder="e.g. Reservation confirmed under John"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }} disabled={loading}>
          {loading ? "Adding..." : "Add to Itinerary"}
        </button>
      </form>
    </Modal>
  );
}
