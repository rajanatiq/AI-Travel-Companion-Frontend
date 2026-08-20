import React, { useState, useEffect } from 'react';
import { CalendarDays, Sparkles, MapPin } from 'lucide-react';
import { api } from '../../api/client';

export function EventsWidget({ destination = "Lahore, Pakistan" }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadEvents() {
      setLoading(true);
      try {
        const today = new Date().toISOString().split('T')[0];
        const endD = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
        const data = await api.discovery.getEvents(destination, today, endD);
        setEvents(data);
      } catch (e) {
        console.error('Events load error:', e);
      } finally {
        setLoading(false);
      }
    }
    if (destination) loadEvents();
  }, [destination]);

  return (
    <div className="ticket-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CalendarDays size={22} color="var(--accent-terracotta)" />
          <h4 className="font-heading" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Local Events & Cultural Festivities
          </h4>
        </div>
        <span className="stamp-badge stamp-expedition">HAPPENINGS</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {events.map((ev, idx) => (
          <div key={idx} style={{ 
            background: 'rgba(255,255,255,0.03)', 
            padding: '14px 16px', 
            borderRadius: '12px', 
            border: '1px solid rgba(255,255,255,0.07)', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            gap: '12px'
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--text-dark)' }}>{ev.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Date: {ev.date} • {ev.category}
              </div>
            </div>
            <span className="stamp-badge stamp-verified" style={{ fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
              SCHEDULED
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
