import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Globe, DollarSign, Sparkles, X, ChevronDown, Check } from 'lucide-react';
import { api } from '../../api/client';
import { getCityCurrency } from '../../utils/currency';

export function CityAutocomplete({ 
  value, 
  onChange, 
  onSelectCity, 
  placeholder = "Type any city worldwide (e.g. Tokyo, Lahore, Dubai, Paris)...",
  required = false,
  className = "form-input"
}) {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef(null);
  const debounceTimerRef = useRef(null);

  // Sync external value
  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  // Load suggestions as user types
  const fetchSuggestions = async (searchTerm) => {
    setLoading(true);
    try {
      const results = await api.places.autocompleteCities(searchTerm);
      setSuggestions(results || []);
      setIsOpen(true);
      setSelectedIndex(-1);
    } catch (err) {
      console.warn('Autocomplete fetch fallback:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (onChange) onChange(val);

    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => {
      fetchSuggestions(val);
    }, 120);
  };

  const handleFocus = () => {
    fetchSuggestions(query);
  };

  const handleSelect = (cityObj) => {
    const destStr = cityObj.destination || `${cityObj.city}, ${cityObj.country}`;
    setQuery(destStr);
    if (onChange) onChange(destStr);
    if (onSelectCity) onSelectCity(cityObj);
    setIsOpen(false);
  };

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard navigation (Arrow keys & Enter)
  const handleKeyDown = (e) => {
    if (!isOpen || suggestions.length === 0) {
      if (e.key === 'ArrowDown') setIsOpen(true);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
        handleSelect(suggestions[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          className={className}
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          required={required}
          style={{ paddingLeft: '40px', paddingRight: query ? '34px' : '14px', fontSize: '0.975rem', fontWeight: 600 }}
          autoComplete="off"
        />
        <MapPin 
          size={18} 
          style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-terracotta)' }} 
        />
        {query && (
          <button
            type="button"
            onClick={() => { setQuery(''); if (onChange) onChange(''); fetchSuggestions(''); }}
            style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            title="Clear"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 6px)',
          left: 0,
          right: 0,
          background: '#131c2e',
          border: '1px solid var(--accent-terracotta)',
          borderRadius: '14px',
          boxShadow: '0 16px 36px rgba(0,0,0,0.7), 0 0 20px rgba(234, 88, 12, 0.2)',
          zIndex: 999,
          maxHeight: '340px',
          overflowY: 'auto',
          padding: '6px'
        }}>
          {loading && suggestions.length === 0 ? (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Finding matching worldwide cities & live rates...
            </div>
          ) : suggestions.length === 0 ? (
            <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No predefined city found. Type any custom city in the world to explore!
            </div>
          ) : (
            <div>
              <div style={{ padding: '6px 10px 4px 10px', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 800 }}>
                Matching Worldwide Destinations ({suggestions.length})
              </div>

              {suggestions.map((item, idx) => {
                const isSelected = selectedIndex === idx;
                const localDaily = Math.round((item.avg_daily_cost_usd || 75) * (item.exchange_rate_to_usd || 1));
                const formattedDailyLocal = `${item.currency_symbol || '$'} ${localDaily.toLocaleString()} ${item.currency_code || 'USD'}`;

                return (
                  <div
                    key={item.destination || idx}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      background: isSelected ? 'rgba(234, 88, 12, 0.2)' : 'transparent',
                      border: isSelected ? '1px solid rgba(234, 88, 12, 0.35)' : '1px solid transparent',
                      transition: 'all 0.12s ease',
                      marginBottom: '3px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                      
                      {/* Left: Flag, City, Country */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '1.25rem' }}>{item.flag || '🌍'}</span>
                        <div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span>{item.city}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{item.country}</span>
                          </div>
                          
                          {/* Popular places preview tags */}
                          {item.popular_places && item.popular_places.length > 0 && (
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
                              <span>Spots:</span>
                              <span style={{ color: 'var(--accent-sunset-light)' }}>
                                {item.popular_places.slice(0, 3).join(' • ')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right: Currency & Live Rate Badge */}
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          gap: '4px',
                          background: 'rgba(5, 150, 105, 0.18)', 
                          border: '1px solid rgba(5, 150, 105, 0.35)', 
                          color: 'var(--accent-emerald-light)', 
                          padding: '2px 8px', 
                          borderRadius: '6px', 
                          fontSize: '0.75rem', 
                          fontWeight: 700 
                        }}>
                          <span>1 USD = {item.currency_symbol}{item.exchange_rate_to_usd} {item.currency_code}</span>
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          Avg daily: ${item.avg_daily_cost_usd || 75} USD ({formattedDailyLocal})
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
