import React from 'react';
import { ActivityCard } from './ActivityCard';
import { Footprints, Plus, DollarSign, Clock } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';
import { formatDualCurrency } from '../../utils/currency';

export function ItineraryTimeline({ dayData, dayNumber, onEditItem, onDeleteItem, onAddItem }) {
  const { activeTrip } = useTravel();
  const destination = activeTrip?.destination || '';

  if (!dayData || !dayData.items || dayData.items.length === 0) {
    return (
      <div className="card-white" style={{ padding: '48px 32px', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🗺️</div>
        <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: '0.95rem' }}>
          No activities scheduled for this day yet.
        </p>
        {onAddItem && (
          <button className="btn btn-coral btn-sm" onClick={onAddItem}>
            <Plus size={15} /> Add Activity
          </button>
        )}
      </div>
    );
  }

  const dualDayEstimate = formatDualCurrency(dayData.day_budget_estimate || 0, destination);

  return (
    <div>
      {/* Day Header */}
      <div className="timeline-day-header">
        <div>
          <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.70)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
            Day {dayNumber} Schedule
          </div>
          <div style={{ fontFamily: 'Outfit', fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            {dayData.date || `Day ${dayNumber}`}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.70)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
            Day Budget
          </div>
          <div style={{ fontFamily: 'Outfit', fontSize: '1rem', fontWeight: 900, color: 'var(--text-dark)' }}>
            ~{dualDayEstimate}
          </div>
        </div>
      </div>

      {/* Activity Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {dayData.items.map((item, idx) => (
          <React.Fragment key={item.id}>
            <ActivityCard
              item={item}
              onEdit={onEditItem}
              onDelete={onDeleteItem}
            />
            {idx < dayData.items.length - 1 && (
              <div className="transit-badge">
                <Footprints size={13} color="var(--teal)" />
                <span>Transit ~15–20 min</span>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
