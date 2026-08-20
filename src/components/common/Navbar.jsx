import React, { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { Compass, Calendar, DollarSign, CloudSun, Plus, User, LogOut, RefreshCw, WifiOff, MapPin, Plane } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';

export function Navbar({ activeTab, setActiveTab, onOpenPlanner, onOpenAuth, onOpenProfile }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { offlineQueue, syncOfflineQueue, activeTrip } = useTravel();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const userDisplayName = user?.full_name || user?.email?.split('@')[0] || 'Explorer';
  const avatarUrl = user?.avatar_url || (user?.email ? `https://ui-avatars.com/api/?name=${encodeURIComponent(userDisplayName)}&background=0ABFBC&color=fff&size=64` : null);

  return (
    <nav className="navbar">
      <div className="navbar-inner">

        {/* Brand */}
        <div className="navbar-brand" onClick={() => setActiveTab('landing')}>
          <div className="navbar-logo-icon">
            <Plane size={22} />
          </div>
          <div className="navbar-brand-text">
            <span className="navbar-brand-name">Wanderlust AI</span>
            <span className="navbar-brand-sub">AI Travel Companion</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <button
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Calendar size={16} />
            <span>My Trips</span>
          </button>

          {activeTrip && (
            <button
              className={`nav-link ${activeTab === 'itinerary' ? 'active' : ''}`}
              onClick={() => setActiveTab('itinerary')}
            >
              <Compass size={16} />
              <span>Itinerary</span>
            </button>
          )}

          {activeTrip && (
            <button
              className={`nav-link ${activeTab === 'budget' ? 'active' : ''}`}
              onClick={() => setActiveTab('budget')}
            >
              <DollarSign size={16} />
              <span>Budget</span>
            </button>
          )}

          <button
            className={`nav-link ${activeTab === 'discovery' ? 'active' : ''}`}
            onClick={() => setActiveTab('discovery')}
          >
            <CloudSun size={16} />
            <span>Weather Forecast & Currency</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="navbar-actions">

          {/* Offline Sync Badge */}
          {offlineQueue.length > 0 && (
            <button
              className="btn btn-sm"
              style={{ background: '#FFFBEB', color: '#92400E', border: '1px solid #FDE68A' }}
              onClick={syncOfflineQueue}
              title="Sync offline changes"
            >
              <WifiOff size={13} />
              {offlineQueue.length} Pending
              <RefreshCw size={12} style={{ animation: 'spin 2s linear infinite' }} />
            </button>
          )}

          <ThemeToggle />
          {/* Plan New Trip */}
          <button className="btn btn-coral btn-sm" onClick={onOpenPlanner}>
            <Plus size={15} />
            Plan Trip
          </button>

          {/* Auth / Profile */}
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 10, borderLeft: '2px solid var(--border-card)' }}>
              <button
                onClick={onOpenProfile}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  background: 'var(--teal-pale)', border: '1.5px solid var(--border-mid)',
                  borderRadius: 99, padding: '4px 12px 4px 4px',
                  cursor: 'pointer', transition: 'var(--transition)', color: 'var(--teal-dark)'
                }}
                title="View Profile"
              >
                <img
                  src={avatarUrl}
                  alt="Profile"
                  style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--teal)' }}
                />
                <span style={{ fontSize: '0.84rem', fontWeight: 700, maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {userDisplayName}
                </span>
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setShowLogoutModal(true)}
                style={{ padding: '7px 9px' }}
                title="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button className="btn btn-white btn-sm" onClick={onOpenAuth}>
              <User size={14} />
              Sign In
            </button>
          )}
        </div>

      </div>

      {showLogoutModal && (
        <div className="modal-backdrop" onClick={() => setShowLogoutModal(false)}>
          <div className="modal-content" style={{ maxWidth: 360, margin: '15vh auto' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}><LogOut size={20} color="var(--accent-coral)"/> Confirm Logout</h2>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-mid)', marginBottom: 24, fontSize: '0.95rem' }}>
                Are you sure you want to securely log out of Wanderlust AI?
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowLogoutModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-coral btn-sm" onClick={() => { setShowLogoutModal(false); logout(); }} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <LogOut size={14} /> Yes, Log Out
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </nav>
  );
}



