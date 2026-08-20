import React, { useState, useEffect } from 'react';
import { CloudSun, Wind, Droplets, Sun, CloudRain } from 'lucide-react';
import { api } from '../../api/client';

export function WeatherWidget({ destination = "Lahore, Pakistan" }) {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadWeather() {
      setLoading(true);
      try {
        const today = new Date().toISOString().split('T')[0];
        const endD = new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0];
        const data = await api.discovery.getWeather(destination, today, endD);
        setForecast(data);
      } catch (e) {
        console.error('Weather load error:', e);
      } finally {
        setLoading(false);
      }
    }
    if (destination) loadWeather();
  }, [destination]);

  return (
    <div className="ticket-card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CloudSun size={22} color="var(--accent-sunset)" />
          <h4 className="font-heading" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)' }}>
            Weather Forecast • {destination.split(',')[0]}
          </h4>
        </div>
        <span className="stamp-badge stamp-verified">LIVE SATELLITE</span>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
          Retrieving live meteorological data...
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '12px' }}>
          {forecast.map((day, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{day.date}</div>
              <Sun size={24} color="#fbbf24" style={{ margin: '0 auto 6px auto' }} />
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)' }}>{Math.round(day.temp_high)}°C</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Low: {Math.round(day.temp_low)}°C</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--accent-sunset)', marginTop: '4px', fontWeight: 600 }}>{day.condition}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
