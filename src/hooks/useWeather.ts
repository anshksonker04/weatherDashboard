import { useState, useEffect, useCallback } from 'react';
import type { WeatherData } from '../types/weather';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherService';
import { useLocalStorage } from './useLocalStorage';

interface UseWeatherReturn {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  geolocating: boolean;
  recentSearches: string[];
  searchCity: (city: string) => Promise<void>;
  detectGeolocation: () => void;
  clearRecentSearches: () => void;
  removeRecentCity: (city: string) => void;
}

export function useWeather(defaultCity = 'London'): UseWeatherReturn {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [geolocating, setGeolocating] = useState<boolean>(false);
  
  // Persist recent searches (max 8)
  const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('recent_searches', []);

  // Search by City Name
  const searchCity = useCallback(async (city: string) => {
    if (!city || city.trim() === '') return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherByCity(city.trim());
      setWeatherData(data);
      
      // Update recent searches list
      setRecentSearches((prev) => {
        const formattedCity = data.current.cityName;
        const filtered = prev.filter((item) => item.toLowerCase() !== formattedCity.toLowerCase());
        return [formattedCity, ...filtered].slice(0, 8); // Keep top 8
      });
    } catch (err: any) {
      console.error('Error searching city weather:', err);
      setError(err.message || 'An error occurred while fetching weather data.');
    } finally {
      setLoading(false);
    }
  }, [setRecentSearches]);

  // Search by Coordinates
  const searchCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherByCoords(lat, lon);
      setWeatherData(data);
      
      // Update recent searches list with resolved city name
      setRecentSearches((prev) => {
        const formattedCity = data.current.cityName;
        const filtered = prev.filter((item) => item.toLowerCase() !== formattedCity.toLowerCase());
        return [formattedCity, ...filtered].slice(0, 8);
      });
    } catch (err: any) {
      console.error('Error fetching coordinate weather:', err);
      setError(err.message || 'An error occurred while fetching coordinate weather.');
    } finally {
      setLoading(false);
    }
  }, [setRecentSearches]);

  // Detect Geolocation
  const detectGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setGeolocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        searchCoords(latitude, longitude).finally(() => {
          setGeolocating(false);
        });
      },
      (err) => {
        console.warn('Geolocation error:', err);
        setGeolocating(false);
        
        let message = 'Failed to retrieve your location.';
        if (err.code === err.PERMISSION_DENIED) {
          message = 'Location access denied. Please search for your city manually.';
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          message = 'Location information is currently unavailable.';
        } else if (err.code === err.TIMEOUT) {
          message = 'Request to get user location timed out.';
        }
        
        // Don't override existing weather data with error if we already have data
        if (!weatherData) {
          setError(message);
          // Load default city if location fails and we have no data
          searchCity(defaultCity);
        } else {
          // If we already have data, just toast/alert the error without crashing
          alert(message);
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  }, [defaultCity, searchCity, searchCoords, weatherData]);

  // Clear all recent searches
  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, [setRecentSearches]);

  // Remove a specific recent search city
  const removeRecentCity = useCallback((city: string) => {
    setRecentSearches((prev) => prev.filter((item) => item !== city));
  }, [setRecentSearches]);

  // Initial loading
  useEffect(() => {
    // Try recent searches first, or default city, or geolocation
    if (recentSearches.length > 0) {
      searchCity(recentSearches[0]);
    } else {
      // Ask for geolocation on load (non-blocking) or load default city
      detectGeolocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    weatherData,
    loading,
    error,
    geolocating,
    recentSearches,
    searchCity,
    detectGeolocation,
    clearRecentSearches,
    removeRecentCity,
  };
}
