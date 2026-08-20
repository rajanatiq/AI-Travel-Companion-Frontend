import React, { useState, useEffect } from 'react';
import { Search, Star, MapPin, Compass } from 'lucide-react';
import { api } from '../../api/client';

export function PlacesExplorer({ destination = "Lahore, Pakistan" }) {
  const [query, setQuery] = useState('');
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadPlaces() {
      setLoading(true);
      try {
        const data = await api.places.nearby(destination);
        setPlaces(data);
      } catch (e) {
        console.error('Places load error:', e);
      } finally {
        setLoading(false);
      }
    }
    if (destination) loadPlaces();
  }, [destination]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const data = await api.places.search(query, destination);
      setPlaces(data);
    } catch (e) {
      console.error('Search error:', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ticket-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Compass size={22} color="var(--accent-sunset)" />
          <h4 className="font-heading" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Attractions & Landmark Explorer
          </h4>
        </div>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="text" 
            className="form-input" 
            placeholder="Search spot or category..." 
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ padding: '7px 12px', fontSize: '0.85rem', width: '190px' }}
          />
          <button type="submit" className="btn btn-primary btn-sm">
            <Search size={14} />
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '14px' }}>
        {places.slice(0, 6).map((p, idx) => (
          <div key={idx} style={{ 
            background: 'rgba(255,255,255,0.03)', 
            borderRadius: '14px', 
            padding: '14px', 
            border: '1px solid rgba(255,255,255,0.08)', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between',
            transition: 'all 0.15s ease'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span className="badge badge-category" style={{ fontSize: '0.7rem' }}>{p.category}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#fbbf24', fontSize: '0.8rem', fontWeight: 700 }}>
                  <Star size={13} fill="#fbbf24" />
                  {p.rating}
                </span>
              </div>
              <h5 className="font-heading" style={{ fontSize: '0.975rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>
                {p.name}
              </h5>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                {p.description || "Top rated scenic landmark."}
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', fontSize: '0.75rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '8px' }}>
              <span>Duration: {p.visit_duration_min || 90} min</span>
              <span style={{ color: 'var(--accent-emerald-light)', fontWeight: 800 }}>~${p.est_cost || 20} USD</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
