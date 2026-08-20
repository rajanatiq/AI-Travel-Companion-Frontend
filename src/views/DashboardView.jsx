import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { useAuth } from '../context/AuthContext';
import {
  Calendar, DollarSign, Compass, MapPin, Trash2, Search, Plane, Clock
} from 'lucide-react';

const DEST_PHOTOS = {
  tokyo: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80',
  japan: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
  paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
  france: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80',
  lahore: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=800&q=80',
  pakistan: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&q=80',
  dubai: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
  istanbul: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
};

function getDestPhoto(dest) {
  const d = (dest || '').toLowerCase();
  for (const [key, url] of Object.entries(DEST_PHOTOS)) {
    if (d.includes(key)) return url;
  }
  return 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80';
}

export function DashboardView({ onOpenPlanner, onSelectTrip, onOpenAuth }) {
  const { trips, loadingTrips, deleteTrip } = useTravel();
  const { user, isAuthenticated } = useAuth();
  const [tripToDelete, setTripToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteConfirm = async () => {
    if (!tripToDelete) return;
    setIsDeleting(true);
    try {
      await deleteTrip(tripToDelete.id);
      setTripToDelete(null);
    } finally {
      setIsDeleting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="view-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', background: 'var(--bg-card)', padding: '40px', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}>
          <Compass size={48} color="var(--teal)" style={{ marginBottom: '20px' }} />
          <h2 style={{ fontSize: '1.8rem', color: 'var(--text-dark)', marginBottom: '10px' }}>Sign in to view your trips</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Save your itineraries and access them anywhere.</p>
          <button className="btn btn-coral" onClick={onOpenAuth}>Sign In Now</button>
        </div>
      </div>
    );
  }

  return (
    <div className="view-container" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <div className="section-badge"><Plane size={12} /> MY TRIPS</div>
          <h2 className="section-title" style={{ margin: 0 }}>Your Expeditions</h2>
        </div>
        <button className="btn btn-coral" onClick={onOpenPlanner}>
          <Plane size={16} style={{ marginRight: '6px' }} /> Plan Trip Now
        </button>
      </div>

      {loadingTrips ? (
        <div className="loader-container" style={{ padding: '80px 0' }}>
          <div className="spinner"></div>
          <p>Loading your expeditions...</p>
        </div>
      ) : trips.length === 0 ? (
        <div className="empty-state" style={{ background: 'var(--bg-card)', padding: '60px 20px', borderRadius: '16px', border: '1px solid var(--border-card)', boxShadow: 'var(--shadow-sm)', textAlign: 'center' }}>
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80" 
            alt="Empty" 
            style={{ width: '100%', maxWidth: '400px', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '20px', opacity: 0.8 }}
          />
          <h3 style={{ fontSize: '1.8rem', color: 'var(--text-dark)', marginBottom: '12px' }}>Start Your Journey</h3>
          <p style={{ maxWidth: '400px', margin: '0 auto 24px', color: 'var(--text-muted)' }}>
            You haven\'t planned any trips yet. Let AI build you a real itinerary with verified spots and live prices.
          </p>
          <button className="btn btn-coral" style={{ padding: '14px 32px', fontSize: '1.1rem' }} onClick={onOpenPlanner}>
            Plan My First Trip
          </button>
        </div>
      ) : (
        <div className="trips-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {trips.map(trip => {
            const dest = trip.destination || trip.city || 'Unknown';
            return (
              <div key={trip.id} className="trip-card" style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', background: 'var(--bg-card)', boxShadow: 'var(--shadow-md)', cursor: 'pointer', border: '1px solid var(--border-card)', transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                
                {/* Delete Button overlaid */}
                <button 
                  className="btn-icon-danger"
                  style={{ position: 'absolute', top: 12, right: 12, zIndex: 10, background: 'rgba(0,0,0,0.5)', color: 'var(--text-dark)', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer' }}
                  onClick={(e) => { e.stopPropagation(); setTripToDelete(trip); }}
                >
                  <Trash2 size={16} />
                </button>

                <div onClick={() => onSelectTrip(trip.id)}>
                  <div style={{ height: '180px', width: '100%', position: 'relative' }}>
                    <img src={getDestPhoto(dest)} alt={dest} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '20px' }}>
                      <h3 style={{ color: 'var(--text-dark)', fontSize: '1.4rem', fontWeight: 800, margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{dest}</h3>
                    </div>
                  </div>
                  
                  <div style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Calendar size={14} />
                        {new Date(trip.start_date).toLocaleDateString()}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Clock size={14} />
                        {trip.num_days} Days
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--teal)', fontWeight: 600, fontSize: '0.9rem' }}>
                      <DollarSign size={14} />
                      Budget: ${trip.budget}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {tripToDelete && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '400px', textAlign: 'center', padding: '30px' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Trash2 size={30} color="#DC2626" />
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '10px', color: 'var(--text-dark)' }}>Delete Expedition?</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Are you sure you want to delete your trip to <strong>{tripToDelete.destination}</strong>? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setTripToDelete(null)} disabled={isDeleting}>Cancel</button>
              <button className="btn" style={{ background: '#DC2626', color: 'var(--text-dark)' }} onClick={handleDeleteConfirm} disabled={isDeleting}>
                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
