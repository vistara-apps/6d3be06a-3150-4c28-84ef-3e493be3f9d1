'use client';

import { useState, useEffect } from 'react';
import { LocationData } from '@/types';

interface UseGeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

interface UseGeolocationReturn {
  location: LocationData | null;
  error: string | null;
  loading: boolean;
  requestLocation: () => void;
}

/**
 * Custom hook for handling geolocation with state-to-location mapping
 */
export function useGeolocation(options: UseGeolocationOptions = {}): UseGeolocationReturn {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    enableHighAccuracy = true,
    timeout = 10000,
    maximumAge = 300000 // 5 minutes
  } = options;

  /**
   * Convert coordinates to state using a simple lookup
   * In production, this would use a proper geocoding service
   */
  const getStateFromCoordinates = (lat: number, lng: number): string => {
    // Simplified state boundaries - in production, use proper geocoding
    const stateBounds: Record<string, { minLat: number; maxLat: number; minLng: number; maxLng: number }> = {
      'CA': { minLat: 32.5, maxLat: 42.0, minLng: -124.5, maxLng: -114.1 },
      'NY': { minLat: 40.5, maxLat: 45.0, minLng: -79.8, maxLng: -71.8 },
      'TX': { minLat: 25.8, maxLat: 36.5, minLng: -106.6, maxLng: -93.5 },
      'FL': { minLat: 24.4, maxLat: 31.0, minLng: -87.6, maxLng: -80.0 },
      'IL': { minLat: 36.9, maxLat: 42.5, minLng: -91.5, maxLng: -87.0 }
    };

    for (const [state, bounds] of Object.entries(stateBounds)) {
      if (
        lat >= bounds.minLat &&
        lat <= bounds.maxLat &&
        lng >= bounds.minLng &&
        lng <= bounds.maxLng
      ) {
        return state;
      }
    }

    // Default fallback - in production, use proper geocoding
    return 'CA'; // Default to California for demo
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const state = getStateFromCoordinates(latitude, longitude);
        
        setLocation({
          latitude,
          longitude,
          state,
          accuracy: accuracy || 0
        });
        setLoading(false);
      },
      (error) => {
        let errorMessage = 'Unable to retrieve location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
        
        setError(errorMessage);
        setLoading(false);
      },
      {
        enableHighAccuracy,
        timeout,
        maximumAge
      }
    );
  };

  return {
    location,
    error,
    loading,
    requestLocation
  };
}

