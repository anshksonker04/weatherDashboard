import React from 'react';
import type { CurrentWeather, TemperatureUnit } from '../types/weather';
import {
  formatTemperature,
  formatWindSpeed,
  formatVisibility,
  formatTime,
} from '../utils/helpers';
import {
  FiThermometer,
  FiDroplet,
  FiWind,
  FiCompass,
  FiEye,
} from 'react-icons/fi';
import { WiSunrise, WiSunset } from 'react-icons/wi';

interface WeatherDetailsProps {
  current: CurrentWeather;
  unit: TemperatureUnit;
}

export const WeatherDetails: React.FC<WeatherDetailsProps> = ({ current, unit }) => {
  const formattedSunrise = formatTime(current.sunrise, current.timezone);
  const formattedSunset = formatTime(current.sunset, current.timezone);

  const detailItems = [
    {
      title: 'Feels Like',
      value: formatTemperature(current.feelsLike, unit),
      icon: <FiThermometer className="w-5 h-5 text-amber-500 dark:text-amber-400" />,
      desc: 'Thermal sensation',
    },
    {
      title: 'Humidity',
      value: `${current.humidity}%`,
      icon: <FiDroplet className="w-5 h-5 text-blue-500 dark:text-blue-400" />,
      desc: 'Air moisture level',
    },
    {
      title: 'Wind Speed',
      value: formatWindSpeed(current.windSpeed, unit),
      icon: <FiWind className="w-5 h-5 text-teal-500 dark:text-teal-400" />,
      desc: 'Current movement',
    },
    {
      title: 'Air Pressure',
      value: `${current.pressure} hPa`,
      icon: <FiCompass className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />,
      desc: 'Atmospheric weight',
    },
    {
      title: 'Visibility',
      value: formatVisibility(current.visibility, unit),
      icon: <FiEye className="w-5 h-5 text-sky-500 dark:text-sky-400" />,
      desc: 'Distance view clarity',
    },
    {
      title: 'Sun Cycle',
      value: formattedSunrise,
      valueAlt: formattedSunset,
      icon: <WiSunrise className="w-8 h-8 text-amber-400 -ml-1.5" />,
      iconAlt: <WiSunset className="w-8 h-8 text-orange-400 -ml-1.5" />,
      isSunCycle: true,
      desc: 'Sunrise / Sunset',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {detailItems.map((item, idx) => (
        <div
          key={`${item.title}-${idx}`}
          className="rounded-2xl glass-panel glass-panel-hover border border-white/20 dark:border-white/5 p-4 flex flex-col justify-between shadow-sm relative overflow-hidden group select-none"
        >
          {/* Decorative faint glow */}
          <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-sky-400/5 dark:bg-sky-400/3 rounded-full blur-xl group-hover:scale-150 transition-transform pointer-events-none"></div>

          {/* Sun Cycle Custom Layout */}
          {item.isSunCycle ? (
            <div className="flex flex-col h-full justify-between">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wide uppercase leading-none">
                {item.title}
              </span>
              
              <div className="grid grid-cols-2 gap-2 my-2">
                <div className="flex items-center gap-1">
                  {item.icon}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 leading-none">RISE</span>
                    <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 mt-0.5">
                      {item.value}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  {item.iconAlt}
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-slate-400 leading-none">SET</span>
                    <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 mt-0.5">
                      {item.valueAlt}
                    </span>
                  </div>
                </div>
              </div>

              <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 mt-auto">
                {item.desc}
              </span>
            </div>
          ) : (
            // Standard Metric Layout
            <div className="flex flex-col h-full justify-between">
              
              {/* Header Label and Icon */}
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wide uppercase leading-none">
                  {item.title}
                </span>
                <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 flex items-center justify-center shadow-inner">
                  {item.icon}
                </div>
              </div>

              {/* Core Metric Value */}
              <div className="my-2.5">
                <span className="text-lg md:text-xl font-extrabold text-slate-700 dark:text-white leading-tight">
                  {item.value}
                </span>
              </div>

              {/* Sub descriptor */}
              <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500">
                {item.desc}
              </span>

            </div>
          )}

        </div>
      ))}
    </div>
  );
};
export default WeatherDetails;
