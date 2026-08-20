import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../api/client';
import { useAuth } from './AuthContext';

const TravelContext = createContext();

export function TravelProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [trips, setTrips] = useState([]);
  const [activeTrip, setActiveTrip] = useState(null);
  const [loadingTrips, setLoadingTrips] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('offline_expense_queue') || '[]');
    } catch {
      return [];
    }
  });
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const fetchTrips = useCallback(async () => {
    if (!isAuthenticated) {
      setTrips([]);
      return;
    }
    setLoadingTrips(true);
    try {
      const data = await api.trips.list();
      setTrips(data);
      if (data.length > 0 && !activeTrip) {
        const fullDetail = await api.trips.get(data[0].id);
        setActiveTrip(fullDetail);
      }
    } catch (err) {
      addNotification('Could not load trips from SQL Server', 'error');
    } finally {
      setLoadingTrips(false);
    }
  }, [isAuthenticated, activeTrip, addNotification]);

  useEffect(() => {
    fetchTrips();
  }, [isAuthenticated]);

  const selectTrip = async (tripId) => {
    try {
      const detail = await api.trips.get(tripId);
      setActiveTrip(detail);
      return detail;
    } catch (err) {
      addNotification('Failed to load trip details', 'error');
    }
  };

  const createTrip = async (tripData) => {
    const created = await api.trips.create(tripData);
    setTrips(prev => [created, ...prev]);
    setActiveTrip(created);
    addNotification(`AI Itinerary for ${created.destination} ready!`, 'success');
    return created;
  };

  const deleteTrip = async (tripId) => {
    try {
      await api.trips.delete(tripId);
      setTrips(prev => prev.filter(t => t.id !== tripId));
      if (activeTrip && activeTrip.id === tripId) {
        const remaining = trips.filter(t => t.id !== tripId);
        if (remaining.length > 0) {
          const nextDetail = await api.trips.get(remaining[0].id);
          setActiveTrip(nextDetail);
        } else {
          setActiveTrip(null);
        }
      }
      addNotification('Trip permanently deleted from database.', 'success');
      return true;
    } catch (err) {
      addNotification(err.message || 'Failed to delete trip from SQL Server', 'error');
      return false;
    }
  };

  // Offline Expenses Management
  const queueOfflineExpense = (tripId, expense) => {
    const item = {
      ...expense,
      tripId,
      id: crypto.randomUUID(),
      logged_at: new Date().toISOString()
    };
    const updatedQueue = [...offlineQueue, item];
    setOfflineQueue(updatedQueue);
    localStorage.setItem('offline_expense_queue', JSON.stringify(updatedQueue));
    addNotification('Saved locally (Offline Mode).', 'info');
  };

  const syncOfflineQueue = async () => {
    if (offlineQueue.length === 0) return;
    
    addNotification('Syncing offline expenses with SQL Server...', 'info');
    const grouped = {};
    offlineQueue.forEach(item => {
      grouped[item.tripId] = grouped[item.tripId] || [];
      grouped[item.tripId].push(item);
    });

    try {
      for (const [tripId, items] of Object.entries(grouped)) {
        await api.expenses.syncOffline(tripId, items);
      }
      setOfflineQueue([]);
      localStorage.removeItem('offline_expense_queue');
      addNotification('All offline expenses synced successfully!', 'success');
      if (activeTrip) {
        selectTrip(activeTrip.id);
      }
    } catch (err) {
      addNotification('Failed to sync some offline records', 'error');
    }
  };

  return (
    <TravelContext.Provider value={{
      trips,
      activeTrip,
      setActiveTrip,
      loadingTrips,
      fetchTrips,
      selectTrip,
      createTrip,
      deleteTrip,
      offlineQueue,
      queueOfflineExpense,
      syncOfflineQueue,
      notifications,
      addNotification
    }}>
      {children}
    </TravelContext.Provider>
  );
}

export const useTravel = () => useContext(TravelContext);
