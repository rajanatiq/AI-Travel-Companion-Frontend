import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { CityAutocomplete } from '../common/CityAutocomplete';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Sparkles, Calendar, DollarSign, MapPin, 
  Compass, Flame, Clock, Globe, ArrowRight, ShieldCheck, RefreshCw, Coins
} from 'lucide-react';
import { getCityCurrency, formatDualCurrency, convertUsdToLocal } from '../../utils/currency';
import confetti from 'canvas-confetti';

const POPULAR_DESTINATIONS = [
  { city: 'Tokyo, Japan', flag: '????', tag: 'Futuristic' },
  { city: 'Lahore, Pakistan', flag: '????', tag: 'Heritage' },
  { city: 'Dubai, UAE', flag: '????', tag: 'Luxury' },
  { city: 'Istanbul, Turkey', flag: '????', tag: 'Bosphorus' },
  { city: 'Paris, France', flag: '????', tag: 'Romance' },
  { city: 'Rome, Italy', flag: '????', tag: 'Ancient' },
  { city: 'Cairo, Egypt', flag: '????', tag: 'Pyramids' },
  { city: 'Cape Town, South Africa', flag: '????', tag: 'Ocean' },
  { city: 'London, UK', flag: '????', tag: 'Royalty' },
  { city: 'Toronto, Canada', flag: '????', tag: 'Skyline' },
  { city: 'Sydney, Australia', flag: '????', tag: 'Harbour' },
  { city: 'Bali, Indonesia', flag: '????', tag: 'Tropical' }
];

const AVAILABLE_INTERESTS = [
  { id: 'food', label: '?? Culinary & Street Food' },
  { id: 'history', label: '??? History & Heritage' },
  { id: 'nature', label: '?? Nature & Scenic Parks' },
  { id: 'art', label: '?? Art & Architecture' },
  { id: 'adventure', label: '?? Adventure & Thrills' },
  { id: 'culture', label: '?? Local Culture & Souks' },
  { id: 'shopping', label: '??? Bazaars & Shopping' },
  { id: 'nightlife', label: '?? Nightlife & Lounges' }
];

export function TripPlannerModal({ isOpen, onClose, onTripCreated, initialCity }) {
  const { createTrip, addNotification } = useTravel();
  const { user, isAuthenticated } = useAuth();

  const [destination, setDestination] = useState('Tokyo, Japan');
  const [selectedCityInfo, setSelectedCityInfo] = useState(() => getCityCurrency('Tokyo, Japan'));

  useEffect(() => {
    if (isOpen && initialCity) {
      setDestination(initialCity);
      setSelectedCityInfo(getCityCurrency(initialCity));
    }
  }, [isOpen, initialCity]);

  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 19);
    return d.toISOString().split('T')[0];
  });
  const [budget, setBudget] = useState(1800);
  const [interests, setInterests] = useState(
    user?.preferences?.interests?.length > 0 ? user.preferences.interests : ['food', 'history', 'culture']
  );
  const [pace, setPace] = useState(
    user?.preferences?.pace_preference || 'balanced'
  );
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Scoring POIs & Building Schedule...");

  useEffect(() => {
    let interval;
    if (loading) {
      const messages = [
        "Searching spots...",
        "Planning your trip...",
        "Curating the best places...",
        "You will like it...",
        "Bear with us..."
      ];
      let i = 0;
      setLoadingMessage(messages[0]);
      interval = setInterval(() => {
        i = (i + 1) % messages.length;
        setLoadingMessage(messages[i]);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Update city currency metadata when destination changes
  useEffect(() => {
    setSelectedCityInfo(getCityCurrency(destination));
  }, [destination]);

  const handleCitySelect = (cityObj) => {
    const destName = cityObj.destination || `${cityObj.city}, ${cityObj.country}`;
    setDestination(destName);
    setSelectedCityInfo({
      code: cityObj.currency_code,
      symbol: cityObj.currency_symbol,
      rate: cityObj.exchange_rate_to_usd,
      flag: cityObj.flag,
      name: cityObj.currency_code,
      popular_places: cityObj.popular_places
    });
  };

  const toggleInterest = (id) => {
    setInterests(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Calculate day count & daily budget
  const calculateDays = () => {
    try {
      const s = new Date(startDate);
      const e = new Date(endDate);
      const diff = Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1);
      return diff;
    } catch {
      return 5;
    }
  };

  const tripDays = calculateDays();
  const dailyBudgetUsd = budget / tripDays;
  const localTotalBudget = Math.round(budget * (selectedCityInfo?.rate || 1));
  const localDailyBudget = Math.round(dailyBudgetUsd * (selectedCityInfo?.rate || 1));

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      addNotification('Please log in or create an account first to save your AI itinerary', 'error');
      return;
    }

    if (!destination.trim()) {
      addNotification('Please enter any city in the world', 'error');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        destination: destination.trim(),
        start_date: startDate,
        end_date: endDate,
        budget_total: Number(budget),
        interests,
        pace
      };

      const newTrip = await createTrip(payload);
      
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      addNotification(`AI Expedition planned for ${destination}!`, 'success');
      onClose();
      if (onTripCreated) onTripCreated(newTrip);
    } catch (err) {
      addNotification(err.message || 'Failed to generate itinerary', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Plan New Worldwide Expedition"
      subtitle="Type any city in the world to see real-time currency conversion, live pricing, and localized AI itineraries"
      maxWidth="700px"
    >
      <form onSubmit={handleGenerate}>
        
        {/* Destination Section with Instant City Autocomplete */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <label className="form-label" style={{ marginBottom: 0 }}>Destination (Real-Time City Search)</label>
            <span style={{ fontSize: '0.75rem', color: 'var(--coral)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Globe size={13} /> Live Autocomplete & Currency
            </span>
          </div>

          <CityAutocomplete
            value={destination}
            onChange={setDestination}
            onSelectCity={handleCitySelect}
            placeholder="Type 't' for Tokyo/Toronto, 'l' for Lahore/London, 'd' for Dubai..."
            required
          />

          {/* Quick worldwide suggestions */}
          <div style={{ marginTop: '10px' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Quick Explorer Hotspots:</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {POPULAR_DESTINATIONS.map(item => (
                <button 
                  type="button" 
                  key={item.city} 
                  onClick={() => setDestination(item.city)}
                  style={{ 
                    background: destination.includes(item.city.split(',')[0]) ? 'var(--teal-pale)' : '#fff', 
                    borderColor: destination.includes(item.city.split(',')[0]) ? 'var(--accent-terracotta)' : 'rgba(255, 255, 255, 0.08)',
                    borderWidth: '1px', 
                    borderStyle: 'solid', 
                    color: destination.includes(item.city.split(',')[0]) ? 'var(--accent-sunset)' : 'var(--text-secondary)',
                    fontSize: '0.78rem', 
                    padding: '4px 9px', 
                    borderRadius: '8px', 
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{item.flag}</span>
                  <span>{item.city.split(',')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Real-Time Live Destination & Currency Exchange Card */}
        {selectedCityInfo && (
          <div style={{
            background: 'linear-gradient(135deg, var(--teal-pale) 0%, rgba(0,119,182,0.06) 100%)',
            border: '1px solid var(--border-mid)',
            borderRadius: '14px',
            padding: '14px 18px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.6rem' }}>{selectedCityInfo.flag || '??'}</span>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>
                  Destination Currency
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                  {selectedCityInfo.name || selectedCityInfo.code} ({selectedCityInfo.code})
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '5px', 
                background: 'rgba(5, 150, 105, 0.22)', 
                border: '1px solid var(--accent-emerald)', 
                color: 'var(--teal-dark)', 
                padding: '3px 10px', 
                borderRadius: '8px', 
                fontSize: '0.825rem', 
                fontWeight: 800 
              }}>
                <Coins size={14} />
                <span>1 USD = {selectedCityInfo.symbol}{selectedCityInfo.rate} {selectedCityInfo.code}</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                Live exchange rate applied to itinerary
              </div>
            </div>
          </div>
        )}

        {/* Date Ranges */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Departure Date</label>
            <input 
              type="date" 
              className="form-input" 
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Return Date ({tripDays} Days)</label>
            <input 
              type="date" 
              className="form-input" 
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Budget Total with REAL-TIME Local Currency Conversion */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <label className="form-label" style={{ marginBottom: 2 }}>Total Expedition Budget</label>
              <div style={{ fontSize: '0.78rem', color: 'var(--coral)' }}>
                Real-time conversion: ~{selectedCityInfo.symbol} {localTotalBudget.toLocaleString()} {selectedCityInfo.code}
              </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-sand)', fontFamily: 'Outfit, sans-serif' }}>
                ${budget} USD
              </span>
              <div style={{ fontSize: '0.75rem', color: 'var(--teal-dark)', fontWeight: 700 }}>
                ~${dailyBudgetUsd.toFixed(0)} USD ({selectedCityInfo.symbol}{localDailyBudget.toLocaleString()})/day
              </div>
            </div>
          </div>

          <input 
            type="range" 
            min="250" 
            max="15000" 
            step="50"
            value={budget}
            onChange={e => setBudget(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-terracotta)', cursor: 'pointer' }}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            <span>$250 USD</span>
            <span>$5,000 USD</span>
            <span>$15,000+ USD</span>
          </div>
        </div>

        {/* Interests Selection - Checkbox Style */}
        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <label className="form-label" style={{ marginBottom: 0 }}>Expedition Focus & Vibes</label>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{interests.length} selected</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {AVAILABLE_INTERESTS.map(item => {
              const isSelected = interests.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleInterest(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: isSelected ? '2px solid var(--teal)' : '1.5px solid var(--border-card)',
                    background: isSelected ? 'var(--teal-pale)' : '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                    userSelect: 'none',
                  }}
                >
                  {/* Custom Checkbox */}
                  <div style={{
                    width: 20,
                    height: 20,
                    borderRadius: 5,
                    border: isSelected ? 'none' : '2px solid var(--border-card)',
                    background: isSelected ? 'linear-gradient(135deg, var(--teal) 0%, var(--ocean-light) 100%)' : '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: isSelected ? 'var(--shadow-teal)' : 'none',
                    transition: 'all 0.18s ease',
                  }}>
                    {isSelected && (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2 6L5 9L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected ? 'var(--teal-dark)' : 'var(--text-mid)',
                    transition: 'all 0.15s ease',
                  }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pace Selection */}
        <div className="form-group">
          <label className="form-label">Travel Pace & Intensity</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            {[
              { id: 'relaxed', title: 'Slow Travel', desc: '2-3 spots / day' },
              { id: 'balanced', title: 'Balanced Route', desc: '3-4 spots / day' },
              { id: 'packed', title: 'Power Voyager', desc: '5-6 spots / day' },
            ].map(p => (
              <div 
                key={p.id}
                onClick={() => setPace(p.id)}
                style={{
                  background: pace === p.id ? 'var(--teal-pale)' : '#fff',
                  borderColor: pace === p.id ? 'var(--teal)' : 'var(--border-card)',
                  borderWidth: '1px', 
                  borderStyle: 'solid', 
                  borderRadius: '12px', 
                  padding: '12px 10px',
                  cursor: 'pointer', 
                  textAlign: 'center', 
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: pace === p.id ? 'var(--teal-dark)' : 'var(--text-dark)' }}>{p.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button 
          type="submit" 
          className="btn btn-primary btn-lg" 
          style={{ width: '100%', marginTop: '14px' }}
          disabled={loading}
        >
          {loading ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Compass size={22} style={{ animation: 'spin 1.8s linear infinite' }} />
              <span>{loadingMessage}</span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sparkles size={20} />
              <span>Generate AI Expedition Itinerary</span>
            </div>
          )}
        </button>

      </form>
    </Modal>
  );
}

