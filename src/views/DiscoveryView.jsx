import React, { useState, useEffect } from 'react';
import { WeatherWidget } from '../components/discovery/WeatherWidget';
import { EventsWidget } from '../components/discovery/EventsWidget';
import { PlacesExplorer } from '../components/discovery/PlacesExplorer';
import { CityAutocomplete } from '../components/common/CityAutocomplete';
import { useTravel } from '../context/TravelContext';
import { Compass, Sparkles, MapPin, Search, Globe, Coins, ArrowRightLeft, RefreshCw } from 'lucide-react';
import { getCityCurrency, formatDualCurrency } from '../utils/currency';

const POPULAR_WORLDWIDE_CITIES = [
  { name: "Tokyo, Japan", flag: "🇯🇵" },
  { name: "Lahore, Pakistan", flag: "🇵🇰" },
  { name: "Dubai, UAE", flag: "🇦🇪" },
  { name: "Istanbul, Turkey", flag: "🇹🇷" },
  { name: "Cairo, Egypt", flag: "🇪🇬" },
  { name: "London, UK", flag: "🇬🇧" },
  { name: "Paris, France", flag: "🇫🇷" },
  { name: "Rome, Italy", flag: "🇮🇹" },
  { name: "Toronto, Canada", flag: "🇨🇦" },
  { name: "Cape Town, South Africa", flag: "🇿🇦" }
];

export function DiscoveryView() {
  const { activeTrip } = useTravel();
  const [destination, setDestination] = useState(activeTrip ? activeTrip.destination : 'Tokyo, Japan');
  const [cityInfo, setCityInfo] = useState(() => getCityCurrency(activeTrip ? activeTrip.destination : 'Tokyo, Japan'));

  // Currency Converter Widget State
  const [calcAmount, setCalcAmount] = useState(100);
  const [calcFrom, setCalcFrom] = useState('USD');

  useEffect(() => {
    setCityInfo(getCityCurrency(destination));
  }, [destination]);

  const handleCitySelect = (cityObj) => {
    const destStr = cityObj.destination || `${cityObj.city}, ${cityObj.country}`;
    setDestination(destStr);
    setCityInfo({
      code: cityObj.currency_code,
      symbol: cityObj.currency_symbol,
      rate: cityObj.exchange_rate_to_usd,
      flag: cityObj.flag,
      name: cityObj.currency_code
    });
  };

  const convertedLocalAmount = (calcAmount * (cityInfo?.rate || 1)).toLocaleString('en-US', {
    minimumFractionDigits: cityInfo?.rate > 50 ? 0 : 2,
    maximumFractionDigits: cityInfo?.rate > 50 ? 0 : 2
  });

  return (
    <div className="app-container">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-sunset)', fontSize: '0.85rem', fontWeight: 700, marginBottom: '6px' }}>
          <Compass size={16} />
          <span>Global Expedition Toolset & Real-Time Intelligence</span>
        </div>
        <h1 className="font-heading" style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
          Worldwide City Explorer & Currency Hub
        </h1>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
          Real-time weather forecasts, localized events, currency conversion, phrase translations, and custom POI discovery for any location on Earth.
        </p>
      </div>

      {/* Active Destination & Search Bar */}
      <div className="ticket-card" style={{ padding: '22px 24px', marginBottom: '28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px', alignItems: 'center', marginBottom: '16px' }}>
          
          {/* Autocomplete Input */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase' }}>
              Search Any City Worldwide
            </label>
            <CityAutocomplete
              value={destination}
              onChange={setDestination}
              onSelectCity={handleCitySelect}
              placeholder="Type city name (e.g. Tokyo, Toronto, Lahore, Dubai, Paris)..."
            />
          </div>

          {/* Active City Currency Banner */}
          <div style={{
            background: 'rgba(234, 88, 12, 0.1)',
            border: '1px solid rgba(234, 88, 12, 0.3)',
            borderRadius: '12px',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.8rem' }}>{cityInfo.flag || '🌍'}</span>
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-dark)' }}>
                  {destination.split(',')[0]}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-sunset)' }}>
                  Local Currency: {cityInfo.code} ({cityInfo.symbol})
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-emerald-light)' }}>
                1 USD = {cityInfo.symbol}{cityInfo.rate} {cityInfo.code}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                Real-Time Exchange
              </div>
            </div>
          </div>

        </div>

        {/* Worldwide Quick Pick Chips */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Quick Picks:
          </span>
          {POPULAR_WORLDWIDE_CITIES.map(item => (
            <button 
              key={item.name}
              onClick={() => setDestination(item.name)}
              style={{
                background: destination === item.name ? 'linear-gradient(135deg, rgba(234, 88, 12, 0.3) 0%, rgba(217, 119, 6, 0.2) 100%)' : 'rgba(255, 255, 255, 0.04)',
                border: destination === item.name ? '1px solid var(--accent-terracotta)' : '1px solid rgba(255, 255, 255, 0.08)',
                color: destination === item.name ? 'var(--accent-sunset)' : 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                transition: 'all 0.15s ease'
              }}
            >
              <span>{item.flag}</span>
              <span>{item.name.split(',')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Currency Converter Card */}
      <div className="ticket-card" style={{ padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Coins size={22} color="var(--accent-emerald-light)" />
            <h4 className="font-heading" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)' }}>
              Live Currency Calculator ({destination.split(',')[0]})
            </h4>
          </div>
          <span className="stamp-badge stamp-verified">REAL-TIME FOREX RATES</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '16px', alignItems: 'center' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Amount in USD
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type="number"
                min="1"
                step="1"
                className="form-input"
                value={calcAmount}
                onChange={e => setCalcAmount(Number(e.target.value))}
                style={{ paddingLeft: '32px', fontSize: '1.1rem', fontWeight: 800 }}
              />
              <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontWeight: 800 }}>$</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '18px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(234, 88, 12, 0.15)', border: '1px solid rgba(234, 88, 12, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-sunset)' }}>
              <ArrowRightLeft size={18} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
              Converted to {cityInfo.code} ({cityInfo.name})
            </label>
            <div style={{ 
              background: 'rgba(5, 150, 105, 0.14)', 
              border: '1px solid rgba(5, 150, 105, 0.35)', 
              borderRadius: '10px', 
              padding: '11px 16px', 
              fontSize: '1.2rem', 
              fontWeight: 800, 
              color: 'var(--accent-emerald-light)' 
            }}>
              {cityInfo.symbol} {convertedLocalAmount} {cityInfo.code}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
          {[20, 50, 100, 250, 500, 1000, 2500].map(val => (
            <button
              key={val}
              type="button"
              onClick={() => setCalcAmount(val)}
              style={{
                background: calcAmount === val ? 'rgba(5, 150, 105, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                border: calcAmount === val ? '1px solid var(--accent-emerald)' : '1px solid rgba(255, 255, 255, 0.08)',
                color: calcAmount === val ? 'var(--accent-emerald-light)' : 'var(--text-secondary)',
                fontSize: '0.78rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              ${val} USD
            </button>
          ))}
        </div>
      </div>

      {/* Widgets Grid */}
      <div className="discovery-grid">
        <WeatherWidget destination={destination} />
        
        
      </div>
    </div>
  );
}

