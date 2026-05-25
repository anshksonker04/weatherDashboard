import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiNavigation, FiX, FiClock } from 'react-icons/fi';
import { fetchCitySuggestions } from '../services/weatherService';
import { useDebounce } from '../hooks/useDebounce';
import type { GeocodingResponse } from '../types/weather';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onGeolocate: () => void;
  geolocating: boolean;
  recentSearches: string[];
  onRemoveRecent: (city: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  onGeolocate,
  geolocating,
  recentSearches,
  onRemoveRecent,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeocodingResponse[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const debouncedQuery = useDebounce(query, 400);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch suggestions when debounced query updates
  useEffect(() => {
    const getSuggestions = async () => {
      if (debouncedQuery.trim().length < 3) {
        setSuggestions([]);
        return;
      }

      setLoadingSuggestions(true);
      try {
        const results = await fetchCitySuggestions(debouncedQuery);
        setSuggestions(results);
      } catch (err) {
        console.error('Failed to get suggestions', err);
      } finally {
        setLoadingSuggestions(false);
      }
    };

    getSuggestions();
  }, [debouncedQuery]);

  // Click outside listener to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() === '') return;
    onSearch(query.trim());
    setShowDropdown(false);
  };

  const handleSuggestionClick = (city: GeocodingResponse) => {
    const fullName = city.state ? `${city.name}, ${city.state}` : city.name;
    setQuery(fullName);
    onSearch(fullName);
    setSuggestions([]);
    setShowDropdown(false);
  };

  const handleRecentClick = (city: string) => {
    setQuery(city);
    onSearch(city);
    setShowDropdown(false);
  };

  const handleClearInput = () => {
    setQuery('');
    setSuggestions([]);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-40" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="flex gap-2">
        
        {/* Input Wrapper */}
        <div className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search city (e.g. New York, Tokyo)..."
            className="w-full h-12 pl-12 pr-10 rounded-2xl glass-panel border border-white/20 dark:border-white/5 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-400 dark:focus:border-sky-500 text-slate-800 dark:text-white placeholder-slate-400 font-medium transition-all shadow-sm"
            id="city-search-input"
            autoComplete="off"
          />
          
          {/* Search Icon */}
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500 pointer-events-none" />

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              onClick={handleClearInput}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
              aria-label="Clear search input"
            >
              <FiX className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Geolocation Button */}
        <button
          type="button"
          onClick={onGeolocate}
          disabled={geolocating}
          className={`h-12 w-12 flex items-center justify-center rounded-2xl glass-panel glass-panel-hover border border-white/20 dark:border-white/5 text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50 transition-all ${
            geolocating ? 'animate-bounce text-sky-500' : ''
          }`}
          title="Detect current location"
          id="geolocation-btn"
        >
          <FiNavigation className="w-5 h-5" />
        </button>

        {/* Search Submit Button */}
        <button
          type="submit"
          className="h-12 px-6 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 text-white font-semibold shadow-lg hover:shadow-sky-500/20 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-sky-500/50"
          id="search-submit-btn"
        >
          Search
        </button>
      </form>

      {/* Autocomplete & Recents Dropdown */}
      {showDropdown && (
        <div className="absolute top-14 left-0 right-0 rounded-2xl glass-panel border border-white/20 dark:border-white/5 shadow-2xl p-2 max-h-80 overflow-y-auto overflow-x-hidden">
          
          {/* Autocomplete Suggestions */}
          {suggestions.length > 0 && (
            <div className="mb-2">
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                Search Results
              </div>
              {suggestions.map((city, idx) => (
                <button
                  key={`${city.lat}-${city.lon}-${idx}`}
                  onClick={() => handleSuggestionClick(city)}
                  className="w-full px-3 py-2.5 rounded-xl flex items-center gap-3 text-left hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <span className="flex-1 font-semibold text-sm">
                    {city.name}
                    {city.state && <span className="text-slate-400 font-normal">, {city.state}</span>}
                    <span className="ml-1 text-[11px] font-bold text-slate-400 px-1.5 py-0.5 rounded bg-slate-200/40 dark:bg-slate-800/40">
                      {city.country}
                    </span>
                  </span>
                  <span className="text-slate-400 text-xs font-mono">
                    {city.lat.toFixed(2)}°, {city.lon.toFixed(2)}°
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Loading Indicator */}
          {loadingSuggestions && (
            <div className="px-4 py-3 text-sm text-slate-400 flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
              Fetching coordinates...
            </div>
          )}

          {/* Recent Searches (Shown when input is empty or no suggestions yet) */}
          {suggestions.length === 0 && !loadingSuggestions && recentSearches.length > 0 && (
            <div>
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                Recent Searches
              </div>
              {recentSearches.map((city, idx) => (
                <div
                  key={`${city}-${idx}`}
                  className="group/item flex items-center justify-between w-full px-3 py-2.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <button
                    onClick={() => handleRecentClick(city)}
                    className="flex-1 flex items-center gap-3 text-left font-semibold text-sm"
                  >
                    <FiClock className="text-slate-400 w-4 h-4 flex-shrink-0" />
                    <span>{city}</span>
                  </button>
                  <button
                    onClick={() => onRemoveRecent(city)}
                    className="opacity-0 group-hover/item:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all"
                    aria-label={`Remove ${city} from recent searches`}
                  >
                    <FiX className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Empty state inside dropdown */}
          {query.trim().length >= 3 && suggestions.length === 0 && !loadingSuggestions && (
            <div className="px-4 py-4 text-center text-sm text-slate-400">
              No matching locations found for "{query}"
            </div>
          )}

          {/* Default suggestion state when focused with empty query */}
          {query.trim().length < 3 && recentSearches.length === 0 && (
            <div className="px-4 py-4 text-center text-sm text-slate-400">
              Type at least 3 characters to search locations.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
