'use client';

import { useState, useEffect } from 'react';

/**
 * Custom hook for managing localStorage with TypeScript support
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to local storage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Function to remove the item from localStorage
  const removeValue = () => {
    try {
      setStoredValue(initialValue);
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue];
}

/**
 * Hook for managing user preferences
 */
export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage('kyrCards_preferences', {
    language: 'en' as 'en' | 'es',
    selectedState: null as string | null,
    emergencyContacts: [] as Array<{
      id: string;
      name: string;
      phone: string;
      relationship: string;
    }>,
    savedGuides: [] as string[],
    hasSeenIntro: false
  });

  return {
    preferences,
    updatePreferences: setPreferences,
    clearPreferences: () => setPreferences({
      language: 'en',
      selectedState: null,
      emergencyContacts: [],
      savedGuides: [],
      hasSeenIntro: false
    })
  };
}

/**
 * Hook for managing interaction history
 */
export function useInteractionHistory() {
  const [history, setHistory] = useLocalStorage('kyrCards_interactions', [] as Array<{
    id: string;
    timestamp: string;
    location: {
      latitude: number;
      longitude: number;
      state: string;
    };
    summary: string;
    duration?: number;
  }>);

  const addInteraction = (interaction: {
    location: {
      latitude: number;
      longitude: number;
      state: string;
    };
    summary: string;
    duration?: number;
  }) => {
    const newInteraction = {
      id: `interaction_${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...interaction
    };

    setHistory(prev => [newInteraction, ...prev].slice(0, 50)); // Keep last 50 interactions
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return {
    history,
    addInteraction,
    clearHistory
  };
}

