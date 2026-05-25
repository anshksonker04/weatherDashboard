import React from 'react';
import { ThemeToggle } from './ThemeToggle';
import { FiCloudRain } from 'react-icons/fi';
import type { TemperatureUnit } from '../types/weather';

interface NavbarProps {
  unit: TemperatureUnit;
  setUnit: (unit: TemperatureUnit) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ unit, setUnit }) => {
  return (
    <nav className="sticky top-0 z-50 w-full px-4 py-3 md:px-8 glass-panel border-b border-white/20 dark:border-white/5 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-2.5 group">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-500 text-white shadow-lg group-hover:rotate-6 transition-transform duration-300">
            <FiCloudRain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
              AetherSky
            </h1>
            <p className="text-[10px] font-medium tracking-wider text-slate-400 uppercase leading-none mt-0.5">
              Dashboard v4.0
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Unit Toggle Pill */}
          <div className="flex p-0.5 rounded-xl bg-slate-200/60 dark:bg-slate-900/60 border border-slate-300/30 dark:border-slate-800/30">
            <button
              onClick={() => setUnit('metric')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-300 ${
                unit === 'metric'
                  ? 'bg-white dark:bg-slate-800 text-sky-500 dark:text-sky-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
              id="celsius-btn"
            >
              °C
            </button>
            <button
              onClick={() => setUnit('imperial')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-300 ${
                unit === 'imperial'
                  ? 'bg-white dark:bg-slate-800 text-indigo-500 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
              id="fahrenheit-btn"
            >
              °F
            </button>
          </div>

          {/* Theme Mode Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};
