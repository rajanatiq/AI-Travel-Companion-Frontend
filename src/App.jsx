import React, { useState } from 'react';
import { Navbar } from './components/common/Navbar';
import { NotificationContainer } from './components/common/Notification';
import { AuthModal } from './components/auth/AuthModal';
import { ProfileModal } from './components/profile/ProfileModal';
import { TripPlannerModal } from './components/planner/TripPlannerModal';
import { DashboardView } from './views/DashboardView';
import { TripDetailView } from './views/TripDetailView';
import { BudgetView } from './views/BudgetView';
import { DiscoveryView } from './views/DiscoveryView';
import { LandingView } from './views/LandingView';
import { LegalView } from './views/LegalView';
import { useTravel } from './context/TravelContext';
import { useAuth } from './context/AuthContext';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [pendingCity, setPendingCity] = useState(null);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const { notifications, selectTrip } = useTravel();
  const { isAuthenticated } = useAuth();

  const handleSelectTrip = async (tripId) => {
    await selectTrip(tripId);
    setActiveTab('itinerary');
  };

  const handleTripCreated = () => {
    setActiveTab('itinerary');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navigation */}
      <Navbar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main View Router */}
      <main style={{ flex: 1 }}>
        {activeTab === 'landing' && <LandingView onGetStarted={(city) => { setPendingCity(city); setIsPlannerOpen(true); }} onNavigate={setActiveTab} />} 
        {activeTab.startsWith('legal-') && <LegalView page={activeTab.split('-')[1]} onBack={() => setActiveTab('landing')} />} 
        {activeTab === 'dashboard' && (
          <DashboardView 
            onOpenPlanner={() => setIsPlannerOpen(true)}
            onSelectTrip={handleSelectTrip}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {activeTab === 'itinerary' && (
          <TripDetailView 
            onBack={() => setActiveTab('dashboard')}
            onOpenBudget={() => setActiveTab('budget')}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetView 
            onBack={() => setActiveTab('itinerary')}
          />
        )}

        {activeTab === 'discovery' && (
          <DiscoveryView />
        )}
      </main>

      {/* Modals */}
      <TripPlannerModal 
        isOpen={isPlannerOpen}
        initialCity={pendingCity}
        onClose={() => setIsPlannerOpen(false)}
        onTripCreated={handleTripCreated}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {/* Notification Toast Container */}
      <NotificationContainer notifications={notifications} />
    </div>
  );
}




