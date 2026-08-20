import React, { useEffect } from 'react';
import { ArrowLeft, Shield, FileText, Info, Zap } from 'lucide-react';

export function LegalView({ page, onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const content = {
    features: {
      icon: Zap,
      title: "Platform Features",
      date: "Last updated: August 2026",
      text: [
        "Wanderlust AI provides a comprehensive suite of tools for the modern traveler. Our core offering is the instant generation of highly optimized travel itineraries using advanced AI routing algorithms.",
        "We leverage real-time data from global APIs to provide live weather tracking, ensuring you are never caught off guard. Our budget tracking system supports dual-currency conversions with live forex rates, keeping your finances strictly in check.",
        "With an enterprise-grade SQL backend, all your generated trips, personalized preferences, and expense logs are seamlessly synced to the cloud and available across all your devices."
      ]
    },
    about: {
      icon: Info,
      title: "About Wanderlust AI",
      date: "Founded 2026",
      text: [
        "Wanderlust AI was built to solve a fundamental problem: travel planning is broken. Modern travelers waste countless hours cross-referencing spreadsheets, maps, weather apps, and currency calculators.",
        "We built a singular, unified companion that handles the heavy lifting. By combining artificial intelligence with curated global databases and live data feeds, we generate professional-grade travel plans in seconds instead of days.",
        "Our mission is to empower solo travelers, groups, and corporate managers to explore the world with absolute confidence and zero friction."
      ]
    },
    privacy: {
      icon: Shield,
      title: "Privacy Policy",
      date: "Effective Date: August 20, 2026",
      text: [
        "At Wanderlust AI, your privacy is our absolute priority. We believe that your travel plans, budget details, and personal preferences belong strictly to you.",
        "1. Data Collection: We only collect the minimal data required to provide our service. This includes basic profile information for authentication and the itineraries you actively generate.",
        "2. Data Usage: Your data is exclusively used to improve your personal travel experience and sync your trips across your devices. We do NOT run background tracking.",
        "3. Third-Party Sharing: We will NEVER sell, rent, or trade your personal travel data to third-party ad networks, marketing agencies, or data brokers. Your expeditions are your business."
      ]
    },
    terms: {
      icon: FileText,
      title: "Terms of Service",
      date: "Effective Date: August 20, 2026",
      text: [
        "By accessing and using Wanderlust AI, you agree to be bound by these Terms of Service. If you do not agree, please refrain from using our platform.",
        "1. Service Disclaimer: Wanderlust AI generates itineraries based on AI models and external APIs. While we strive for absolute accuracy, we cannot guarantee the opening hours, current pricing, or real-time safety conditions of any suggested location. You must verify critical information locally.",
        "2. User Responsibilities: You are responsible for maintaining the security of your account and for all activities that occur under your account.",
        "3. Intellectual Property: The Wanderlust AI platform, its design system, and underlying algorithms are proprietary. You may not reverse engineer or distribute our software without explicit permission."
      ]
    }
  };

  const data = content[page] || content.privacy;
  const Icon = data.icon;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-off)' }}>
      {/* Header */}
      <header style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border-card)', padding: '20px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={onBack}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--teal)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            <ArrowLeft size={18} /> Back to Home
          </button>
        </div>
      </header>

      {/* Content */}
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--teal-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon color="var(--teal)" size={24} />
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--text-dark)' }}>{data.title}</h1>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '50px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {data.date}
        </p>

        <div style={{ background: 'var(--bg-card)', padding: '40px', borderRadius: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-card)' }}>
          {data.text.map((paragraph, idx) => (
            <p key={idx} style={{ fontSize: '1.05rem', color: 'var(--text-mid)', lineHeight: 1.8, marginBottom: idx === data.text.length - 1 ? 0 : '24px' }}>
              {paragraph}
            </p>
          ))}
        </div>
      </main>
    </div>
  );
}
