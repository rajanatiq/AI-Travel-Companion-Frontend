import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';
import { 
  User, Compass, MapPin, Phone, Calendar, Heart, 
  Sparkles, Globe, Shield, Save, CheckCircle2, Camera
} from 'lucide-react';

const AVATAR_PRESETS = [
  { id: '1', name: 'Global Explorer', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80' },
  { id: '2', name: 'Alpine Nomad', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { id: '3', name: 'Travel Photographer', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { id: '4', name: 'Compass Voyager', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { id: '5', name: 'Backpacker Spirit', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { id: '6', name: 'Island Hopper', url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&q=80' },
];

const TRAVEL_INTERESTS = [
  { id: 'food', label: 'Culinary & Street Food' },
  { id: 'history', label: 'Ancient History & Heritage' },
  { id: 'nature', label: 'Wild Nature & National Parks' },
  { id: 'art', label: 'Art Galleries & Museums' },
  { id: 'adventure', label: 'Outdoor Adventure & Treks' },
  { id: 'culture', label: 'Local Culture & Festivals' },
  { id: 'shopping', label: 'Bazaars & Local Markets' },
  { id: 'nightlife', label: 'Evening Cafes & Nightlife' }
];

export function ProfileModal({ isOpen, onClose }) {
  const { user, updateProfile, updatePreferences } = useAuth();
  const { addNotification } = useTravel();

  const [activeTab, setActiveTab] = useState('passport'); // 'passport' or 'preferences'
  const [loading, setLoading] = useState(false);

  // Profile Fields
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  // Preference Fields
  const [interests, setInterests] = useState(['food', 'history', 'culture']);
  const [pacePreference, setPacePreference] = useState('balanced');
  const [defaultBudgetTier, setDefaultBudgetTier] = useState(2);

  // Sync state when user changes
  useEffect(() => {
    if (user) {
      setFullName(user.full_name || '');
      setPhoneNumber(user.phone_number || '');
      setAge(user.age ? String(user.age) : '');
      setCountry(user.country || '');
      setCity(user.city || '');
      setBio(user.bio || '');
      setAvatarUrl(user.avatar_url || AVATAR_PRESETS[0].url);

      if (user.preferences) {
        setInterests(user.preferences.interests || ['food', 'history', 'culture']);
        setPacePreference(user.preferences.pace_preference || 'balanced');
        setDefaultBudgetTier(user.preferences.default_budget_tier || 2);
      }
    }
  }, [user, isOpen]);

  const toggleInterest = (id) => {
    setInterests(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Save Profile info
      await updateProfile({
        full_name: fullName.trim() || null,
        phone_number: phoneNumber.trim() || null,
        age: age ? parseInt(age, 10) : null,
        country: country.trim() || null,
        city: city.trim() || null,
        bio: bio.trim() || null,
        avatar_url: avatarUrl || null
      });

      // 2. Save Preferences
      await updatePreferences({
        interests,
        pace_preference: pacePreference,
        default_budget_tier: Number(defaultBudgetTier)
      });

      addNotification('Traveler passport and preferences updated successfully!', 'success');
      onClose();
    } catch (err) {
      addNotification(err.message || 'Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const passportNumber = user?.id ? `EXP-${user.id.substring(0, 8).toUpperCase()}` : 'EXP-7890-WNDR';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Traveler Passport & Profile"
      subtitle="Manage your explorer identity, contact details, and travel DNA"
      maxWidth="680px"
    >
      {/* Passport Header Stamp Card */}
      <div className="passport-header-card" style={{
        background: 'linear-gradient(135deg, #1c263b 0%, #151d2f 100%)',
        border: '1px solid rgba(234, 88, 12, 0.35)',
        borderRadius: '16px',
        padding: '18px 22px',
        marginBottom: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Passport Background Watermark */}
        <div style={{
          position: 'absolute',
          right: '-20px',
          bottom: '-20px',
          opacity: 0.06,
          pointerEvents: 'none',
          fontSize: '120px',
          fontWeight: 900,
          fontFamily: 'Outfit, sans-serif'
        }}>
          VOYAGE
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={avatarUrl || AVATAR_PRESETS[0].url} 
                alt="Traveler Avatar" 
                style={{ 
                  width: '64px', 
                  height: '64px', 
                  borderRadius: '50%', 
                  objectFit: 'cover',
                  border: '2px solid var(--accent-terracotta)',
                  boxShadow: '0 0 16px rgba(234, 88, 12, 0.4)'
                }} 
              />
              <div style={{
                position: 'absolute',
                bottom: -4,
                right: -4,
                background: 'var(--accent-terracotta)',
                color: 'var(--text-dark)',
                borderRadius: '50%',
                width: '22px',
                height: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Shield size={12} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 className="font-heading" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                  {fullName || user?.email?.split('@')[0] || 'Voyager Explorer'}
                </h3>
                <span className="stamp-badge stamp-verified">VERIFIED TRAVELER</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>No: <strong style={{ color: 'var(--accent-sunset)', fontFamily: 'monospace' }}>{passportNumber}</strong></span>
                <span>•</span>
                <span>{city && country ? `${city}, ${country}` : 'Global Citizen'}</span>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--accent-amber)', letterSpacing: '0.08em', fontWeight: 700 }}>
              AI TRAVEL COMPANION
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Official Explorer Card
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '10px' }}>
        <button
          type="button"
          onClick={() => setActiveTab('passport')}
          style={{
            background: activeTab === 'passport' ? 'rgba(234, 88, 12, 0.15)' : 'transparent',
            border: activeTab === 'passport' ? '1px solid var(--accent-terracotta)' : '1px solid transparent',
            color: activeTab === 'passport' ? 'var(--accent-sunset)' : 'var(--text-secondary)',
            padding: '8px 16px',
            borderRadius: '10px',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <User size={15} />
          <span>Personal Passport</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('preferences')}
          style={{
            background: activeTab === 'preferences' ? 'rgba(5, 150, 105, 0.15)' : 'transparent',
            border: activeTab === 'preferences' ? '1px solid var(--accent-emerald)' : '1px solid transparent',
            color: activeTab === 'preferences' ? 'var(--accent-emerald-light)' : 'var(--text-secondary)',
            padding: '8px 16px',
            borderRadius: '10px',
            fontSize: '0.875rem',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Compass size={15} />
          <span>Travel DNA & Preferences</span>
        </button>
      </div>

      <form onSubmit={handleSave}>
        {activeTab === 'passport' ? (
          <div>
            {/* Avatar Selector */}
            <div className="form-group">
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Camera size={15} />
                <span>Choose Explorer Avatar</span>
              </label>
              <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '8px' }}>
                {AVATAR_PRESETS.map(p => (
                  <img
                    key={p.id}
                    src={p.url}
                    alt={p.name}
                    title={p.name}
                    onClick={() => setAvatarUrl(p.url)}
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: avatarUrl === p.url ? '3px solid var(--accent-terracotta)' : '2px solid rgba(255,255,255,0.1)',
                      transform: avatarUrl === p.url ? 'scale(1.1)' : 'scale(1)',
                      transition: 'all 0.15s ease'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Full Name & Phone Number */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Captain Alex Rivera"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    style={{ paddingLeft: '38px' }}
                  />
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-terracotta)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number / WhatsApp</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="e.g. +1 (555) 019-2834"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    style={{ paddingLeft: '38px' }}
                  />
                  <Phone size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-terracotta)' }} />
                </div>
              </div>
            </div>

            {/* Age, Country & City */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1.5fr', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  className="form-input"
                  placeholder="28"
                  value={age}
                  onChange={e => setAge(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Country</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Pakistan, USA, Spain"
                    value={country}
                    onChange={e => setCountry(e.target.value)}
                    style={{ paddingLeft: '34px' }}
                  />
                  <Globe size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-sunset)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Home City</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Lahore, New York"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    style={{ paddingLeft: '34px' }}
                  />
                  <MapPin size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-sunset)' }} />
                </div>
              </div>
            </div>

            {/* Bio / Travel Motto */}
            <div className="form-group">
              <label className="form-label">Travel Bio & Motto</label>
              <textarea
                className="form-input"
                rows={3}
                placeholder="Share your travel philosophy, dietary needs, or bucket-list aspirations..."
                value={bio}
                onChange={e => setBio(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>
        ) : (
          <div>
            {/* Travel Interests */}
            <div className="form-group">
              <label className="form-label">Favorite Travel Vibes & Interests</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {TRAVEL_INTERESTS.map(item => (
                  <div
                    key={item.id}
                    className={`chip ${interests.includes(item.id) ? 'selected' : ''}`}
                    onClick={() => toggleInterest(item.id)}
                  >
                    {item.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Preferred Pace */}
            <div className="form-group">
              <label className="form-label">Default Trip Pace</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                {[
                  { id: 'relaxed', title: 'Relaxed', desc: '2-3 spots / day' },
                  { id: 'balanced', title: 'Balanced', desc: '3-4 spots / day' },
                  { id: 'packed', title: 'Packed', desc: '5-6 spots / day' },
                ].map(p => (
                  <div
                    key={p.id}
                    onClick={() => setPacePreference(p.id)}
                    style={{
                      background: pacePreference === p.id ? 'rgba(5, 150, 105, 0.18)' : 'rgba(255,255,255,0.04)',
                      borderColor: pacePreference === p.id ? 'var(--accent-emerald)' : 'var(--border-subtle)',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: '12px',
                      padding: '12px 10px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: pacePreference === p.id ? '#34d399' : 'var(--text-primary)' }}>{p.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Budget Tier */}
            <div className="form-group">
              <label className="form-label">Default Budget Style</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                {[
                  { tier: 1, label: '$ Backpacker', desc: 'Budget friendly' },
                  { tier: 2, label: '$$ Standard', desc: 'Great balance' },
                  { tier: 3, label: '$$$ Premium', desc: 'Comfort & chic' },
                  { tier: 4, label: '$$$$ Luxury', desc: 'Top tier luxury' },
                ].map(b => (
                  <div
                    key={b.tier}
                    onClick={() => setDefaultBudgetTier(b.tier)}
                    style={{
                      background: defaultBudgetTier === b.tier ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255,255,255,0.04)',
                      borderColor: defaultBudgetTier === b.tier ? 'var(--accent-sand)' : 'var(--border-subtle)',
                      borderWidth: '1px',
                      borderStyle: 'solid',
                      borderRadius: '12px',
                      padding: '10px 8px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: defaultBudgetTier === b.tier ? '#fbbf24' : 'var(--text-primary)' }}>{b.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{b.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Save CTA */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Sparkles size={16} style={{ animation: 'spin 1.5s linear infinite' }} />
                <span>Saving Passport...</span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Save size={16} />
                <span>Save Passport & DNA</span>
              </div>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
