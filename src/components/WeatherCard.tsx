import React from 'react';
import type { CurrentWeather, TemperatureUnit } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';
import {
  formatDate,
  formatTime,
  formatTemperature,
  getWeatherGradientClass,
  capitalizeWords,
} from '../utils/helpers';
import { FiMapPin, FiCalendar, FiArrowUp, FiArrowDown } from 'react-icons/fi';

interface WeatherCardProps {
  current: CurrentWeather;
  unit: TemperatureUnit;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ current, unit }) => {
  const gradientClass = getWeatherGradientClass(current.conditionId);
  const formattedDate = formatDate(current.dt, current.timezone);
  const formattedTime = formatTime(current.dt, current.timezone);

  return (
    <div
      className={`w-full rounded-3xl p-6 text-white shadow-xl ${gradientClass} transition-all duration-500 transform hover:scale-[1.01] hover:shadow-2xl flex flex-col justify-between h-full relative overflow-hidden`}
    >
      
      {/* Decorative Blur Orbs inside gradient card */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-black/10 rounded-full blur-2xl pointer-events-none"></div>

      {/* Header Info */}
      <div className="relative z-10 flex justify-between items-start">
        <div className="flex flex-col gap-1">
          
          {/* City & Country */}
          <div className="flex items-center gap-1.5">
            <FiMapPin className="w-4 h-4 text-sky-200 animate-pulse" />
            <h2 className="text-2xl font-bold tracking-tight select-none">
              {current.cityName}
              <span className="text-sm font-bold text-sky-100/80 bg-white/15 px-2 py-0.5 rounded-lg ml-2 border border-white/10">
                {current.country}
              </span>
            </h2>
          </div>

          {/* Date / Time */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-100/90 mt-1 select-none">
            <FiCalendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
            <span className="text-white/40">•</span>
            <span>Local Time: {formattedTime}</span>
          </div>

        </div>

        {/* Big Premium Weather Icon */}
        <div className="p-2 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md shadow-inner flex items-center justify-center">
          <WeatherIcon
            conditionId={current.conditionId}
            iconCode={current.icon}
            className="w-14 h-14"
          />
        </div>
      </div>

      {/* Middle: Big Temp */}
      <div className="relative z-10 my-8">
        <div className="flex items-baseline select-none">
          <span className="text-7xl font-extrabold tracking-tighter filter drop-shadow-md">
            {Math.round(unit === 'metric' ? current.temp : (current.temp * 9) / 5 + 32)}
          </span>
          <span className="text-4xl font-bold tracking-tighter text-sky-100 filter drop-shadow-sm">
            °{unit === 'metric' ? 'C' : 'F'}
          </span>
        </div>
        
        {/* Condition Text */}
        <div className="text-lg font-bold tracking-wide capitalize mt-2 text-sky-50/95 filter drop-shadow-sm select-none">
          {capitalizeWords(current.conditionDesc)}
        </div>
      </div>

      {/* Footer: Min/Max Temps */}
      <div className="relative z-10 flex gap-4 text-sm font-semibold select-none bg-black/10 hover:bg-black/15 py-2 px-3 rounded-2xl w-fit border border-white/5 backdrop-blur-sm transition-colors">
        <div className="flex items-center gap-1 text-sky-100">
          <FiArrowUp className="w-4 h-4" />
          <span>High:</span>
          <span>{formatTemperature(current.tempMax, unit)}</span>
        </div>
        <span className="text-white/20">|</span>
        <div className="flex items-center gap-1 text-sky-200">
          <FiArrowDown className="w-4 h-4" />
          <span>Low:</span>
          <span>{formatTemperature(current.tempMin, unit)}</span>
        </div>
      </div>

    </div>
  );
};
export default WeatherCard;
