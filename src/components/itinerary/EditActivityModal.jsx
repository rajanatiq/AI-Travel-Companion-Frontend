import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { api } from '../../api/client';
import { useTravel } from '../../context/TravelContext';

export function EditActivityModal({ isOpen, onClose, tripId, item, onUpdated }) {
  const { addNotification } = useTravel();
  const [name, setName] = useState('');
  const [scheduledTime, setScheduledTime] = useState('09:00');
  const [durationMin, setDurationMin] = useState(60);
  const [estCost, setEstCost] = useState(20);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (item) {
      setName(item.name || '');
      setScheduledTime(item.scheduled_time || '09:00');
      setDurationMin(item.duration_min || 60);
      setEstCost(item.est_cost || 0);
      setNotes(item.notes || '');
    }
  }, [item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!item) return;
    setLoading(true);
    try {
      const payload = {
        name,
        scheduled_time: scheduledTime,
        duration_min: Number(durationMin),
        est_cost: Number(estCost),
        notes
      };
      await api.itinerary.updateItem(tripId, item.id, payload);
      addNotification('Activity updated successfully!', 'success');
      onClose();
      if (onUpdated) onUpdated();
    } catch (err) {
      addNotification('Failed to update activity', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Activity" subtitle="Reschedule or update details">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Activity Name</label>
          <input 
            type="text" 
            className="form-input" 
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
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
        </div>

        <div className="form-group">
          <label className="form-label">Estimated Cost ($ USD)</label>
          <input 
            type="number" 
            min="0" 
            step="5"
            className="form-input" 
            value={estCost}
            onChange={e => setEstCost(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Notes</label>
          <textarea 
            className="form-input" 
            rows="3" 
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }} disabled={loading}>
          {loading ? "Saving Changes..." : "Save Changes"}
        </button>
      </form>
    </Modal>
  );
}
