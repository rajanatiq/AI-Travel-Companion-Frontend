import React, { useState, useEffect } from 'react';
import { StarRating } from '../components/common/StarRating';
import { useTravel } from '../context/TravelContext';
import { ItineraryTimeline } from '../components/itinerary/ItineraryTimeline';
import { AddActivityModal } from '../components/itinerary/AddActivityModal';
import { EditActivityModal } from '../components/itinerary/EditActivityModal';
import { WeatherWidget } from '../components/discovery/WeatherWidget';
import {
  Calendar, DollarSign, MapPin, Plus, ArrowLeft,
  Compass, Trash2, AlertTriangle, Plane, Clock, Globe
} from 'lucide-react';
import { api } from '../api/client';

const DEST_PHOTOS = {
  tokyo:     'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&q=85',
  paris:     'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=85',
  lahore:    'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=1200&q=85',
  dubai:     'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=85',
  london:    'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=85',
  rome:      'https://images.unsplash.com/photo-1552832230-c0197dd561b5?w=1200&q=85',
  istanbul:  'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&q=85',
  bali:      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=85',
  skardu:    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85',
  islamabad: 'https://images.unsplash.com/photo-1572949645841-19b6b95ab5d9?w=1200&q=85',
  karachi:   'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85',
  faisalabad: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=1200&q=85',
};

function getHeroPhoto(dest) {
  const d = (dest || '').toLowerCase();
  for (const [k, v] of Object.entries(DEST_PHOTOS)) {
    if (d.includes(k)) return v;
  }
  return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=85';
}

export function TripDetailView({ onBack, onOpenBudget }) {
  const { activeTrip, selectTrip, deleteTrip, addNotification } = useTravel();
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [tripRating, setTripRating] = useState(0);

  useEffect(() => {
    if (activeTrip?.id) {
      api.trips.getRating(activeTrip.id)
        .then(res => setTripRating(res.score))
        .catch(() => setTripRating(0));
    }
  }, [activeTrip?.id]);

  const handleRateTrip = async (score) => {
    setTripRating(score);
    try {
      await api.trips.rate(activeTrip.id, score);
      addNotification('Rating saved successfully!', 'success');
    } catch (err) {
      addNotification('Failed to save rating', 'error');
    }
  };

  if (!activeTrip) {
    return (
      <div className="app-container">
        <div className="card-white" style={{ padding: 60, textAlign: 'center' }}>
          <Compass size={36} style={{ margin: '0 auto 12px', color: 'var(--teal)', animation: 'spin 1.5s linear infinite' }} />
          <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>No expedition currently selected.</p>
          <button className="btn btn-primary btn-sm" onClick={onBack}>
            <ArrowLeft size={14} /> Back to Trips
          </button>
        </div>
      </div>
    );
  }

  const days = activeTrip.days || [];
  const currentDayData = days[selectedDayIdx] || days[0];
  const heroPhoto = getHeroPhoto(activeTrip.destination);

  const handleRefresh = async () => { await selectTrip(activeTrip.id); };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Remove this activity from your itinerary?')) return;
    try {
      await api.itinerary.deleteItem(activeTrip.id, itemId);
      addNotification('Activity removed', 'info');
      handleRefresh();
    } catch {
      addNotification('Failed to remove activity', 'error');
    }
  };

  const handleDeleteTripConfirm = async () => {
    setIsDeleting(true);
    try {
      const ok = await deleteTrip(activeTrip.id);
      if (ok) { setShowDeleteModal(false); onBack(); }
    } finally { setIsDeleting(false); }
  };

  return (
    <div>
      {/* ── DESTINATION HERO BANNER ── */}
      <div style={{ position: 'relative', height: 300, overflow: 'hidden' }}>
        <img
          src={heroPhoto}
          alt={activeTrip.destination}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(7,22,36,0.30) 0%, rgba(7,22,36,0.75) 100%)'
        }} />
        {/* Back button top-left */}
        <div style={{ position: 'absolute', top: 20, left: 28, zIndex: 5 }}>
          <button className="btn btn-outline btn-sm" onClick={onBack}>
            <ArrowLeft size={14} /> All Trips
          </button>
        </div>
        {/* Hero content bottom */}
        <div style={{ position: 'absolute', bottom: 28, left: 32, right: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', zIndex: 5, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <MapPin size={14} color="var(--teal-light)" />
              <span style={{ color: 'var(--teal-light)', fontSize: '0.82rem', fontWeight: 700 }}>{activeTrip.destination}</span>
              <span className="stamp-expedition" style={{ background: 'rgba(10,191,188,0.20)', color: 'var(--text-dark)', border: '1px solid rgba(10,191,188,0.4)', padding: '2px 8px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700 }}>{activeTrip.pace} pace</span>
            </div>
            <h1 style={{ fontFamily: 'Playfair Display', fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', fontWeight: 900, color: 'var(--text-dark)', lineHeight: 1.15 }}>
              {activeTrip.destination.split(',')[0]} Expedition
            </h1>
            <div style={{ display: 'flex', gap: 18, marginTop: 8, flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.80)', fontSize: '0.85rem' }}>
                <Calendar size={14} /> {activeTrip.start_date} → {activeTrip.end_date}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6ee7b7', fontSize: '0.85rem', fontWeight: 700 }}>
                <DollarSign size={14} /> ${Number(activeTrip.budget_total).toFixed(0)} USD Budget
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.70)', fontSize: '0.85rem' }}>
                <Clock size={13} /> {days.length} Days
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button className="btn btn-white btn-sm" onClick={onOpenBudget}>
              <DollarSign size={14} /> Budget Tracker
            </button>
            <button className="btn btn-coral btn-sm" onClick={() => setIsAddModalOpen(true)}>
              <Plus size={14} /> Add Stop
            </button>
            <button
              style={{ background: 'rgba(220,38,38,0.85)', border: '1px solid rgba(220,38,38,0.4)', color: 'var(--text-dark)', borderRadius: 999, padding: '8px 14px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, backdropFilter: 'blur(6px)' }}
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 size={13} /> Delete Trip
            </button>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="app-container" style={{ paddingTop: 28 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 310px', gap: 24, alignItems: 'start' }}>

          {/* ── LEFT: DAY TIMELINE ── */}
          <div>
            {/* Day Selector Tabs */}
            <div className="card-white" style={{ marginBottom: 20, padding: '16px 18px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Select Day</div>
              <div className="day-tabs-container">
                {days.map((day, idx) => (
                  <button
                    key={idx}
                    className={`day-tab ${selectedDayIdx === idx ? 'active' : ''}`}
                    onClick={() => setSelectedDayIdx(idx)}
                  >
                    Day {idx + 1}
                    {day.date && <span style={{ opacity: 0.7, marginLeft: 6, fontSize: '0.72rem' }}>{day.date}</span>}
                  </button>
                ))}
              </div>
            </div>

            {currentDayData && (
              <ItineraryTimeline
                dayData={currentDayData}
                dayNumber={selectedDayIdx + 1}
                onDeleteItem={handleDeleteItem}
                onEditItem={(item) => setEditingItem(item)}
              />
            )}
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Weather */}
            <WeatherWidget destination={activeTrip.destination} />

            {/* Trip Summary Card */}
            <div className="card-white">
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={16} color="var(--teal)" /> Trip Summary
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { label: 'Destination', value: activeTrip.destination },
                  { label: 'Duration', value: `${days.length} Days` },
                  { label: 'Travel Pace', value: activeTrip.pace },
                  { label: 'Total Budget', value: `$${Number(activeTrip.budget_total).toFixed(0)} USD` },
                  { label: 'Start Date', value: activeTrip.start_date },
                  { label: 'End Date', value: activeTrip.end_date },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 8, borderBottom: '1px solid var(--border-card)' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>{row.label}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-dark)', fontWeight: 700, textAlign: 'right', maxWidth: 160 }}>{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            
            {/* Trip Rating Card */}
            <div className="card-white" style={{ marginTop: 16 }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: 14 }}>
                Rate Your Trip
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 0' }}>
                <StarRating rating={tripRating} onRate={handleRateTrip} size={28} />
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 10 }}>
                  {tripRating > 0 ? `You rated this trip ${tripRating} stars.` : 'Click a star to rate.'}
                </p>
              </div>
            </div>

            {/* Interests */}
            {activeTrip.interests?.length > 0 && (
              <div className="card-white">
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: 12 }}>Travel Vibes</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activeTrip.interests.map(i => (
                    <span key={i} className="cat-pill cat-culture">{i}</span>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* ── DELETE TRIP MODAL ── */}
      {showDeleteModal && (
        <div className="modal-backdrop" onClick={() => setShowDeleteModal(false)}>
          <div className="modal-content" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
            <div className="modal-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', padding: 12, borderRadius: 12, color: '#DC2626' }}>
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>Delete Expedition?</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Permanent database removal</p>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-mid)', marginBottom: 24, lineHeight: 1.6 }}>
                Delete your trip to <strong>{activeTrip.destination}</strong>? All itinerary items and expenses will be permanently removed from SQL Server.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowDeleteModal(false)} disabled={isDeleting}>Cancel</button>
                <button className="btn btn-danger btn-sm" onClick={handleDeleteTripConfirm} disabled={isDeleting} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Trash2 size={13} />
                  {isDeleting ? 'Deleting...' : 'Yes, Delete Trip'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {isAddModalOpen && (
        <AddActivityModal
          isOpen={isAddModalOpen}
          onClose={() => { setIsAddModalOpen(false); handleRefresh(); }}
          tripId={activeTrip.id}
          days={days}
          selectedDayIdx={selectedDayIdx}
        />
      )}
      {editingItem && (
        <EditActivityModal
          item={editingItem}
          onClose={() => { setEditingItem(null); handleRefresh(); }}
          tripId={activeTrip.id}
        />
      )}
    </div>
  );
}
