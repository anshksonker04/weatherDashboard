import React from 'react';
import { useWeather } from '../hooks/useWeather';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { TemperatureUnit } from '../types/weather';
import { Navbar } from '../components/Navbar';
import { SearchBar } from '../components/SearchBar';
import { RecentSearches } from '../components/RecentSearches';
import { WeatherCard } from '../components/WeatherCard';
import { WeatherDetails } from '../components/WeatherDetails';
import { ForecastCard } from '../components/ForecastCard';
import { WeatherAnalysis } from '../components/WeatherAnalysis';
import { Loader } from '../components/Loader';
import { ErrorMessage } from '../components/ErrorMessage';
import { FiCloudRain, FiMapPin, FiNavigation } from 'react-icons/fi';

export const Dashboard: React.FC = () => {
  // Persistence for Celsius vs Fahrenheit selection
  const [unit, setUnit] = useLocalStorage<TemperatureUnit>('temperature_unit', 'metric');

  // Load weather custom hook
  const {
    weatherData,
    loading,
    error,
    geolocating,
    recentSearches,
    searchCity,
    detectGeolocation,
    clearRecentSearches,
    removeRecentCity,
  } = useWeather('London');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-500 pb-16">
      
      {/* Responsive Navbar */}
      <Navbar unit={unit} setUnit={setUnit} />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-8 flex flex-col gap-6">
        
        {/* Search controls row */}
        <section className="w-full flex flex-col gap-2">
          <SearchBar
            onSearch={searchCity}
            onGeolocate={detectGeolocation}
            geolocating={geolocating}
            recentSearches={recentSearches}
            onRemoveRecent={removeRecentCity}
          />
          
          {/* Quick-select pills */}
          <RecentSearches
            searches={recentSearches}
            onSelect={searchCity}
            onRemove={removeRecentCity}
            onClearAll={clearRecentSearches}
          />
        </section>

        {/* Dynamic Conditional Rendering */}
        {loading ? (
          /* Glassmorphic Skeletons */
          <Loader />
        ) : error ? (
          /* Premium Error UI */
          <ErrorMessage
            message={error}
            onRetry={detectGeolocation}
          />
        ) : weatherData ? (
          /* Main Dashboard layout when data is loaded */
          <div className="flex flex-col gap-6 animate-fade-in">
            
            {/* Top Row Grid: Current Card + Grid Metrics */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              
              {/* Current Temperature and Condition Card */}
              <div className="lg:col-span-1 h-full min-h-[320px]">
                <WeatherCard current={weatherData.current} unit={unit} />
              </div>

              {/* Advanced Grid Metrics Details */}
              <div className="lg:col-span-2 flex flex-col justify-between">
                <WeatherDetails current={weatherData.current} unit={unit} />
              </div>

            </section>

            {/* Middle Section: Smart 7-Day Trend Analysis & Projections */}
            <section className="w-full">
              <WeatherAnalysis
                forecast={weatherData.forecast}
                analysis={weatherData.analysis}
                unit={unit}
              />
            </section>

            {/* Bottom Section: 7-Day Grid Forecast */}
            <section className="w-full">
              <ForecastCard forecast={weatherData.forecast} unit={unit} />
            </section>

          </div>
        ) : (
          /* Premium Welcome Empty State (e.g. before initial fetch completes) */
          <div className="flex-1 w-full max-w-2xl mx-auto flex flex-col items-center justify-center text-center p-8 rounded-3xl glass-panel border border-white/20 dark:border-white/5 my-12 animate-fade-in">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-tr from-sky-400 to-indigo-500 text-white shadow-xl mb-6 animate-bounce">
              <FiCloudRain className="w-10 h-10" />
            </div>
            
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-3">
              Welcome to AetherSky Dashboard
            </h2>
            
            <p className="text-sm font-medium text-slate-400 dark:text-slate-500 max-w-md mb-8 leading-relaxed">
              Explore ultra-detailed real-time weather summaries, 7-day predictions, micro-climate insights, and custom trends. Search a city above or try auto-locating.
            </p>

            <div className="flex gap-4">
              <button
                onClick={detectGeolocation}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 text-white font-semibold shadow-lg hover:shadow-sky-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <FiNavigation className="w-4 h-4" />
                <span>Locate Me</span>
              </button>
              <button
                onClick={() => searchCity('London')}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold transition-all border border-slate-300/20 dark:border-slate-800 active:scale-95 cursor-pointer"
              >
                <FiMapPin className="w-4 h-4" />
                <span>Default (London)</span>
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
export default Dashboard;
