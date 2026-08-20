import React, { useState } from 'react';
import { Search, Zap, DollarSign, Cloud, Globe, Smartphone, CloudFog, Map, ArrowRight, MapPin } from 'lucide-react';
import { CityAutocomplete } from '../components/common/CityAutocomplete';



export function LandingView({ onGetStarted, onNavigate }) {
  const [search, setSearch] = useState("");
  const [exploreCategory, setExploreCategory] = useState(null);
  const [exploreSpots, setExploreSpots] = useState([]);
  const [isExploring, setIsExploring] = useState(false);

  const handleExplore = async (category) => {
    if (!search) { alert("Please select a city first!"); return; }
    setExploreCategory(category);
    setIsExploring(true);
    try {
        const res = await fetch(`http://localhost:8000/api/discovery/ai-spots?city=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`);
        const data = await res.json();
        setExploreSpots(data.places || []);
    } catch (e) {
        console.error(e);
        setExploreSpots([]);
    } finally {
        setIsExploring(false);
    }
  };
  

  

  

  return (
    <div className="landing-page">
      {/* HERO SECTION */}
      <section className="hero-section" style={{ padding: '80px 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', maxWidth: '1200px', margin: '0 auto', alignItems: 'center' }}>
        <div className="hero-content">
          <h1 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '20px', color: 'var(--text-dark)' }}>
            Your Perfect Trip.<br/><span style={{ color: 'var(--teal)' }}>Planned in 60 Seconds.</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '30px', lineHeight: 1.6 }}>
            AI-powered itineraries, real-time budget tracking, live weather forecasts, and worldwide destination discovery. The only travel companion you\'ll ever need.
          </p>
          
          <div style={{ position: 'relative', marginBottom: '40px', display: 'flex', gap: '10px' }}>
            <div style={{ flex: 1, position: 'relative', zIndex: 100 }}>
              <CityAutocomplete 
                value={search}
                onChange={setSearch}
                
                placeholder="Where do you want to go? (e.g. Tokyo, Dubai, Lahore)"
              />
            </div>
            <button onClick={() => onGetStarted(search)} style={{ padding: '16px 32px', borderRadius: '50px', background: 'var(--teal)', color: 'var(--text-dark)', fontWeight: 800, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={18} /> Plan Trip
            </button>
          </div>

<div style={{ display: 'flex', gap: '30px' }}>
            <div><h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)' }}>5,000+</h3><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Destinations</p></div>
            <div><h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)' }}>180K+</h3><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Trips Planned</p></div>
            <div><h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-dark)' }}>92%</h3><p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Satisfaction</p></div>
          </div>
          
          {/* AI DISCOVERY SECTION */}
          {search && (
            <div style={{ marginTop: '30px', padding: '20px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-card)' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '15px' }}>
                <Zap size={16} color="var(--teal)" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '5px' }} />
                AI Spot Discovery
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '15px' }}>Explore real verified spots in {search} before planning.</p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {['History', 'Food', 'Nature', 'Shopping', 'Adventure'].map(cat => (
                  <button 
                    key={cat}
                    onClick={() => handleExplore(cat)}
                    style={{ 
                      padding: '8px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                      background: exploreCategory === cat ? 'var(--teal)' : 'var(--bg-light)', 
                      color: exploreCategory === cat ? 'var(--text-dark)' : 'var(--text-dark)',
                      border: `1px solid ${exploreCategory === cat ? 'var(--teal)' : 'var(--border-card)'}`
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              
              {isExploring && <div style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--teal)' }}>Generating spots using AI...</div>}
              
              {!isExploring && exploreSpots.length > 0 && (
                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '300px', overflowY: 'auto', paddingRight: '10px' }}>
                  {exploreSpots.map((spot, idx) => (
                    <div key={idx} style={{ padding: '12px', background: 'var(--bg-light)', borderRadius: '8px', border: '1px solid var(--border-card)' }}>
                      <h5 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '4px' }}>{spot.name}</h5>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{spot.description}</p>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} color="var(--teal)" /> {spot.location}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        <div className="hero-image" style={{ position: 'relative' }}>
          <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop" alt="Travel Dashboard Preview" style={{ width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow-xl)', border: '4px solid var(--bg-card)' }} />
          <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', background: 'var(--bg-card)', padding: '16px 24px', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(10,191,188,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><DollarSign color="var(--teal)" size={20} /></div>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Budget Saved</p>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-dark)', fontWeight: 800 }}>$1,250 USD</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding: '80px 20px', background: 'var(--bg-light)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '16px' }}>Everything You Need to Travel</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>Wanderlust AI replaces your spreadsheet, maps, weather app, and calculator.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {[
              { icon: Zap, title: "Instant Itineraries", desc: "Generate optimized day plans in 60 seconds with AI routing." },
              { icon: DollarSign, title: "Budget Tracking", desc: "Track expenses in real-time with dual-currency support." },
              { icon: CloudFog, title: "Live Weather", desc: "Real-time forecasts and crowd predictions for your dates." },
              { icon: Globe, title: "Global Coverage", desc: "Works perfectly for any city worldwide with local insights." },
              { icon: Smartphone, title: "Fully Responsive", desc: "Beautiful on mobile, tablet, and desktop screens." },
              { icon: Cloud, title: "Cloud Sync", desc: "All trips saved to your account. Access anywhere, anytime." }
            ].map((f, i) => (
              <div key={i} style={{ background: 'var(--bg-card)', padding: '32px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-card)', transition: 'transform 0.3s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--teal-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <f.icon color="var(--teal)" size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{ padding: '100px 20px', background: 'linear-gradient(135deg, var(--teal) 0%, var(--ocean) 100%)', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--text-dark)', marginBottom: '20px' }}>Ready to Plan Your Next Adventure?</h2>
          <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', marginBottom: '40px' }}>Join 180,000+ travelers who\'ve already discovered their perfect trips.</p>
          <button onClick={() => onGetStarted(search)} style={{ padding: '20px 48px', borderRadius: '50px', background: 'var(--text-dark)', color: 'var(--teal-dark)', fontSize: '1.1rem', fontWeight: 800, border: 'none', cursor: 'pointer', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            Start Planning Free <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: 'var(--bg-dark)', padding: '60px 20px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          <div>
            <h4 style={{ color: 'var(--text-dark)', fontWeight: 800, marginBottom: '20px' }}>Product</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('legal-features'); }} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', cursor: 'pointer' }}>Features</a>
            </div>
          </div>
          <div>
            <h4 style={{ color: 'var(--text-dark)', fontWeight: 800, marginBottom: '20px' }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('legal-about'); }} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', cursor: 'pointer' }}>About Us</a>
            </div>
          </div>
          <div>
            <h4 style={{ color: 'var(--text-dark)', fontWeight: 800, marginBottom: '20px' }}>Legal</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('legal-privacy'); }} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', cursor: 'pointer' }}>Privacy Policy</a>
              <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('legal-terms'); }} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', cursor: 'pointer' }}>Terms of Service</a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>
          © 2026 Wanderlust AI. All rights reserved. ✈️ Made with 💜 for travelers.
        </div>
      </footer>
    </div>
  );
}
