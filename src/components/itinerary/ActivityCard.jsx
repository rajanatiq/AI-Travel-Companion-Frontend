import React, { useState } from 'react';
import { Clock, DollarSign, MapPin, Edit3, Trash2, Navigation, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { formatDualCurrency } from '../../utils/currency';
import { useTravel } from '../../context/TravelContext';

const CAT_META = {
  history:   { label: 'History & Heritage',  emoji: 'ðŸ›ï¸', cls: 'cat-history'   },
  food:      { label: 'Culinary & Food',      emoji: 'ðŸ½ï¸', cls: 'cat-food'      },
  nature:    { label: 'Nature & Parks',       emoji: 'ðŸŒ¿', cls: 'cat-nature'    },
  art:       { label: 'Art & Architecture',   emoji: 'ðŸŽ¨', cls: 'cat-art'       },
  adventure: { label: 'Adventure & Thrills',  emoji: 'ðŸ§—', cls: 'cat-adventure' },
  culture:   { label: 'Local Culture',        emoji: 'ðŸŽ­', cls: 'cat-culture'   },
  shopping:  { label: 'Bazaars & Shopping',   emoji: 'ðŸ›ï¸', cls: 'cat-shopping'  },
  nightlife: { label: 'Nightlife & Lounges',  emoji: 'ðŸŒƒ', cls: 'cat-nightlife' },
};

const CROWD_META = {
  low:    { label: 'Quiet',    cls: 'crowd-low'    },
  medium: { label: 'Moderate', cls: 'crowd-medium' },
  high:   { label: 'Busy',     cls: 'crowd-high'   },
};

export function ActivityCard({ item, onEdit, onDelete }) {
  const { activeTrip } = useTravel();
  const [showMap, setShowMap] = useState(false);
  const destination = activeTrip?.destination || '';

  const catInfo = CAT_META[item.category?.toLowerCase()] || { label: item.category, emoji: 'ðŸ“', cls: 'cat-culture' };
  const crowdInfo = CROWD_META[item.crowd_level] || CROWD_META.medium;

  const dualCost = item.est_cost != null ? formatDualCurrency(item.est_cost, destination) : null;

  const hasCoords = item.lat && item.lon && (Math.abs(Number(item.lat)) > 0.001 || Math.abs(Number(item.lon)) > 0.001);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((item.name || '') + ' ' + destination)}`;

  // Clean address for display
  let displayAddr = item.address || destination.split(',')[0];
  if (item.notes && item.notes.includes('(Location:')) {
    displayAddr = item.notes.split('(Location:')[1].replace(')', '').trim();
  }
  if (displayAddr.length > 60) displayAddr = displayAddr.substring(0, 60) + 'â€¦';

  return (
    <div className="spot-card" style={{ padding: 0 }}>
      {/* â”€â”€ HEADER SECTION (No Picture) â”€â”€ */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-off)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className={`cat-pill ${catInfo.cls}`} style={{ border: '1px solid currentColor', background: 'transparent' }}>
              {catInfo.emoji} {catInfo.label}
            </span>
            <span className={`crowd-badge ${crowdInfo.cls}`} style={{ border: '1px solid currentColor', background: 'transparent' }}>
              {crowdInfo.label}
            </span>
          </div>
          
          <div style={{ display: 'flex', gap: 6 }}>
            
            <button
              style={{ background: 'rgba(220,38,38,0.05)', border: '1px solid rgba(220,38,38,0.3)', color: '#dc2626', width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.2s' }}
              onClick={() => onDelete(item.id)} title="Delete"
            ><Trash2 size={14} /></button>
          </div>
        </div>
        
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <span style={{
              background: 'var(--teal-pale)', color: 'var(--teal-dark)', padding: '3px 10px',
              borderRadius: 6, fontSize: '0.78rem', fontWeight: 800,
              display: 'flex', alignItems: 'center', gap: 5, border: '1px solid var(--border-mid)'
            }}>
              <Clock size={12} />{item.scheduled_time?.slice(0,5)}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {item.duration_min} min visit
            </span>
          </div>
          <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-dark)', lineHeight: 1.25, marginTop: 8 }}>
            {item.name}
          </div>
        </div>
      </div>

      {/* â”€â”€ CONTENT SECTION â”€â”€ */}
      <div className="spot-card-content" style={{ padding: '16px 20px' }}>
        {/* Address row with Maps link */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 1, minWidth: 0 }}>
            <MapPin size={14} color="var(--teal)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--teal-dark)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {displayAddr}
            </span>
          </div>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="maps-link" onClick={e => e.stopPropagation()} style={{ background: 'var(--teal)', color: 'var(--text-dark)', border: 'none', fontWeight: 700 }}>
            <Navigation size={12} /> Maps <ExternalLink size={11} />
          </a>
        </div>

        {/* Coordinates row */}
        {hasCoords && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-mid)', background: 'var(--bg-subtle)', padding: '3px 8px', borderRadius: 6, fontFamily: 'monospace', border: '1px solid var(--border-card)' }}>
              ðŸ“ {Number(item.lat).toFixed(4)}Â°, {Number(item.lon).toFixed(4)}Â°
            </span>
          </div>
        )}

        {/* Description */}
        {item.notes && (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-mid)', lineHeight: 1.6, marginBottom: 16 }}>
            {item.notes.split('(Location:')[0].trim()}
          </p>
        )}

        {/* Footer: cost + map toggle */}
        <div className="spot-card-footer" style={{ borderTop: '1px dashed var(--border-card)', paddingTop: 12, marginTop: 0 }}>
          {dualCost ? (
            <span className="spot-card-cost" style={{ fontSize: '0.85rem', fontWeight: 800 }}>
              <DollarSign size={13} />{dualCost}
            </span>
          ) : <div />}
          {hasCoords && (
            <button
              onClick={() => setShowMap(!showMap)}
              style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'transparent', border: '1px solid var(--teal)', borderRadius: 6, padding: '5px 12px', fontSize: '0.75rem', fontWeight: 700, color: 'var(--teal)', cursor: 'pointer' }}
            >
              <MapPin size={12} />
              {showMap ? 'Hide Map' : 'Show Map'}
              {showMap ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          )}
        </div>

        {/* Inline mini-map embed */}
        {showMap && hasCoords && (
          <div style={{ marginTop: 12, borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border-mid)', boxShadow: 'var(--shadow-sm)' }}>
            <iframe
              title={`Map: ${item.name}`}
              width="100%"
              height="200"
              frameBorder="0"
              style={{ display: 'block' }}
              src={`https://maps.google.com/maps?q=${item.lat},${item.lon}&hl=en&z=15&output=embed`}
              allowFullScreen
            />
          </div>
        )}
      </div>
    </div>
  );
}

