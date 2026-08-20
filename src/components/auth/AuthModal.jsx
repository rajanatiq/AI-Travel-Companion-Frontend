import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';
import { Mail, Lock, Sparkles, User, Compass } from 'lucide-react';

export function AuthModal({ isOpen, onClose }) {
  const { login, register } = useAuth();
  const { addNotification } = useTravel();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
        addNotification('Welcome back, Voyager!', 'success');
      } else {
        await register(email, password, 'en', fullName);
        addNotification('Explorer Passport created successfully!', 'success');
      }
      onClose();
    } catch (err) {
      addNotification(err.message || 'Authentication failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isLogin ? "Explorer Sign In" : "Issue Explorer Passport"}
      subtitle={isLogin ? "Access your saved expeditions and SQL-synced itineraries" : "Create your worldwide travel account & AI expedition companion"}
    >
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Captain Alex Rivera" 
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                style={{ paddingLeft: '40px' }}
              />
              <User size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-terracotta)' }} />
            </div>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Email Address</label>
          <div style={{ position: 'relative' }}>
            <input 
              type="email" 
              className="form-input" 
              placeholder="explorer@wanderlust.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{ paddingLeft: '40px' }}
            />
            <Mail size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-sunset)' }} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input 
              type="password" 
              className="form-input" 
              placeholder="At least 8 characters" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={8}
              style={{ paddingLeft: '40px' }}
            />
            <Lock size={17} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-sunset)' }} />
          </div>
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-lg" 
          style={{ width: '100%', marginTop: '14px' }}
          disabled={loading}
        >
          {loading ? "Processing..." : (isLogin ? "Sign In to Passport" : "Issue Explorer Passport")}
        </button>

        <div style={{ textAlign: 'center', marginTop: '18px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          {isLogin ? "Don't have a passport yet?" : "Already registered your passport?"}{' '}
          <button 
            type="button" 
            onClick={() => setIsLogin(!isLogin)}
            style={{ background: 'none', border: 'none', color: 'var(--accent-sunset)', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline' }}
          >
            {isLogin ? "Create Passport" : "Sign In"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
