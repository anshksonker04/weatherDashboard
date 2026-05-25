import React from 'react';
import type { DailyForecast, TemperatureUnit } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';
import { formatTemperature, formatDate } from '../utils/helpers';
import { FiUmbrella } from 'react-icons/fi';

interface ForecastCardProps {
  forecast: DailyForecast[];
  unit: TemperatureUnit;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({ forecast, unit }) => {
  return (
    <div className="w-full flex flex-col gap-3.5">
      
      {/* Title */}
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 pl-1 select-none">
        7-Day Extended Forecast
      </h3>

      {/* Grid Container */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {forecast.map((day, idx) => {
          const isToday = idx === 0;
          const isProjected = day.isProjection;

          return (
            <div
              key={`${day.date}-${idx}`}
              className={`rounded-2xl p-4 flex flex-col items-center justify-between shadow-sm relative overflow-hidden transition-all duration-300 transform select-none ${
                isToday
                  ? 'bg-gradient-to-b from-sky-500/10 to-indigo-500/10 border-2 border-sky-400 dark:border-sky-500/60 shadow-md ring-1 ring-sky-500/20'
                  : isProjected
                  ? 'glass-panel border border-dashed border-sky-400/40 dark:border-sky-500/20 bg-sky-400/5 dark:bg-sky-950/20'
                  : 'glass-panel border border-white/20 dark:border-white/5'
              } glass-panel-hover`}
            >
              {/* Projected / Today Tag */}
              {isToday && (
                <div className="absolute top-0 right-0 left-0 bg-gradient-to-r from-sky-400 to-indigo-500 text-white text-[9px] font-extrabold uppercase py-0.5 text-center tracking-wider shadow">
                  Today
                </div>
              )}
              {isProjected && (
                <div className="absolute top-0 right-0 left-0 bg-indigo-500/20 text-indigo-400 text-[8px] font-bold uppercase py-0.5 text-center tracking-wider border-b border-indigo-500/10">
                  Projected
                </div>
              )}

              {/* Day Name */}
              <div className={`text-xs font-bold uppercase tracking-wider text-center mt-1.5 ${isToday ? 'text-sky-500 dark:text-sky-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {day.dayOfWeek.slice(0, 3)}
              </div>

              {/* Date */}
              <div className="text-[10px] font-bold text-slate-400 leading-none mt-0.5">
                {formatDate(new Date(day.date + 'T12:00:00Z').getTime() / 1000).split(',')[0]}
              </div>

              {/* Dynamic Animated Icon */}
              <div className="my-3 p-1.5 rounded-full bg-slate-100/40 dark:bg-slate-900/40 border border-slate-200/25 dark:border-slate-800/25 flex items-center justify-center shadow-inner">
                <WeatherIcon
                  conditionId={day.conditionId}
                  iconCode={day.icon}
                  className="w-10 h-10"
                />
              </div>

              {/* Temperature Min/Max */}
              <div className="flex items-center gap-1.5 font-bold mt-1 text-xs">
                <span className="text-slate-700 dark:text-white">
                  {formatTemperature(day.tempMax, unit)}
                </span>
                <span className="text-slate-300 dark:text-slate-600">|</span>
                <span className="text-slate-400 dark:text-slate-500">
                  {formatTemperature(day.tempMin, unit)}
                </span>
              </div>

              {/* Rain Probability (if > 0) */}
              <div className="flex items-center gap-1 mt-2 text-[10px] font-extrabold text-sky-500 dark:text-sky-400">
                <FiUmbrella className="w-3.5 h-3.5" />
                <span>{Math.round(day.pop * 100)}%</span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ForecastCard;
