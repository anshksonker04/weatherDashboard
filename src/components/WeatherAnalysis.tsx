import React, { useState } from 'react';
import type { DailyForecast, WeatherAnalysisReport, TemperatureUnit } from '../types/weather';
import { formatTemperature } from '../utils/helpers';
import {
  FiTrendingUp,
  FiTrendingDown,
  FiActivity,
  FiAlertCircle,
  FiAward,
  FiCheckCircle,
} from 'react-icons/fi';

interface WeatherAnalysisProps {
  forecast: DailyForecast[];
  analysis: WeatherAnalysisReport;
  unit: TemperatureUnit;
}

export const WeatherAnalysis: React.FC<WeatherAnalysisProps> = ({
  forecast,
  analysis,
  unit,
}) => {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);

  // Compute temperatures for rendering the chart scale
  const maxTemps = forecast.map((d) => d.tempMax);
  const minTemps = forecast.map((d) => d.tempMin);
  
  const absoluteMax = Math.max(...maxTemps);
  const absoluteMin = Math.min(...minTemps);
  const tempRange = absoluteMax - absoluteMin || 1; // avoid division by zero

  return (
    <div className="w-full rounded-3xl glass-panel border border-white/20 dark:border-white/5 p-6 shadow-md flex flex-col gap-6 select-none">
      
      {/* Header Title */}
      <div className="flex items-center justify-between border-b border-slate-200/40 dark:border-slate-800/40 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <FiActivity className="w-5 h-5 text-sky-500 animate-pulse" />
            <span>7-Day Weather Analytics & Projections</span>
          </h3>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
            Machine learning estimations and trend projections for days 6 and 7
          </p>
        </div>

        {/* Dynamic Trend Badge */}
        <div
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-extrabold shadow-sm ${
            analysis.tempTrend === 'rising'
              ? 'bg-rose-500/10 text-rose-500 dark:text-rose-400 border border-rose-500/20'
              : analysis.tempTrend === 'falling'
              ? 'bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20'
              : 'bg-slate-500/10 text-slate-500 dark:text-slate-400 border border-slate-500/20'
          }`}
        >
          {analysis.tempTrend === 'rising' ? (
            <FiTrendingUp className="w-4 h-4" />
          ) : analysis.tempTrend === 'falling' ? (
            <FiTrendingDown className="w-4 h-4" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
          )}
          <span className="uppercase tracking-wider">Trend: {analysis.tempTrend}</span>
        </div>
      </div>

      {/* Main Analysis Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns (Col Span 2): Modern Interactive Chart */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-500">
            <span>WEEKLY TEMPERATURE RANGE PROFILE</span>
            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/20 px-2 py-0.5 rounded-md border border-indigo-500/10">
              Interactive Bar Track
            </span>
          </div>

          {/* Pure CSS Chart Container */}
          <div className="relative h-48 bg-slate-200/20 dark:bg-slate-900/40 rounded-2xl border border-slate-200/30 dark:border-slate-800/30 p-4 flex gap-4 md:gap-6 justify-between items-end">
            
            {/* Horizontal Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
              <div className="border-t border-slate-400 dark:border-slate-500 text-[9px] font-bold font-mono text-right pr-2">
                {formatTemperature(absoluteMax, unit)}
              </div>
              <div className="border-t border-dashed border-slate-400 dark:border-slate-500 text-[9px] font-bold font-mono text-right pr-2">
                {formatTemperature((absoluteMax + absoluteMin) / 2, unit)}
              </div>
              <div className="border-t border-slate-400 dark:border-slate-500 text-[9px] font-bold font-mono text-right pr-2">
                {formatTemperature(absoluteMin, unit)}
              </div>
            </div>

            {/* Vertical Bars mapping 7 days */}
            {forecast.map((day, idx) => {
              // Calculate percentage positions for thermal range bounds
              const minVal = day.tempMin;
              const maxVal = day.tempMax;
              
              const bottomPercent = ((minVal - absoluteMin) / tempRange) * 100;
              const topPercent = ((maxVal - absoluteMin) / tempRange) * 100;
              const heightPercent = Math.max(12, topPercent - bottomPercent); // minimum 12% for visibility

              return (
                <div
                  key={`${day.date}-${idx}`}
                  className="flex-1 flex flex-col items-center h-full relative"
                  onMouseEnter={() => setHoveredDay(idx)}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  {/* The range bar */}
                  <div
                    className="absolute w-2.5 sm:w-3.5 md:w-5 rounded-full transition-all duration-500 cursor-pointer shadow-sm"
                    style={{
                      bottom: `${bottomPercent}%`,
                      height: `${heightPercent}%`,
                    }}
                  >
                    <div
                      className={`w-full h-full rounded-full bg-gradient-to-t transition-all ${
                        day.isProjection
                          ? 'from-indigo-400/40 to-sky-400/40 border border-indigo-400/30'
                          : 'from-indigo-500 to-sky-400 hover:from-indigo-600 hover:to-sky-500'
                      } ${hoveredDay === idx ? 'scale-110 shadow-lg shadow-sky-500/10' : ''}`}
                    />

                    {/* Tooltip Overlay */}
                    {hoveredDay === idx && (
                      <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20 glass-panel border border-white/40 dark:border-slate-800 p-2 rounded-xl shadow-2xl text-[10px] font-bold flex flex-col gap-1 w-20 text-center animate-fade-in">
                        <span className="text-slate-400">{day.dayOfWeek.slice(0, 3)}</span>
                        <span className="text-slate-800 dark:text-white leading-none">
                          {formatTemperature(maxVal, unit)}
                        </span>
                        <span className="text-slate-400 font-normal border-t border-slate-200/50 dark:border-slate-800 pt-0.5">
                          {formatTemperature(minVal, unit)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Day marker label */}
                  <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 mt-auto pt-2">
                    {day.dayOfWeek.slice(0, 3)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Key Metrics & Personalized Insights */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <div className="text-xs font-bold text-slate-400 dark:text-slate-500">
            PERSONALIZED RECOMMENDATIONS
          </div>

          <div className="flex-1 rounded-2xl bg-gradient-to-br from-slate-200/25 to-slate-200/5 dark:from-slate-900/30 dark:to-slate-900/10 border border-slate-200/35 dark:border-slate-800/35 p-4 flex flex-col gap-4 justify-between">
            
            {/* General Advice text box */}
            <div className="flex gap-3">
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500 dark:text-sky-400 flex-shrink-0 flex items-center justify-center h-10 w-10">
                <FiAward className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Weekly Recommendation
                </span>
                <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-400 leading-relaxed">
                  {analysis.recommendation}
                </p>
              </div>
            </div>

            {/* Favorable Outdoors window */}
            <div className="flex gap-3 border-t border-slate-200/40 dark:border-slate-800/40 pt-3">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-500 dark:text-teal-400 flex-shrink-0 flex items-center justify-center h-10 w-10">
                <FiCheckCircle className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Favorable Outdoor Windows
                </span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {analysis.bestOutdoorSlots.map((slot, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-extrabold text-teal-500 dark:text-teal-400 bg-teal-500/5 dark:bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/10"
                    >
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Warnings panel */}
            {(analysis.rainWarning || analysis.windAlert) && (
              <div className="flex gap-2.5 items-center bg-amber-500/5 border border-amber-500/20 rounded-xl p-2.5 mt-1">
                <FiAlertCircle className="w-4 h-4 text-amber-500 animate-pulse flex-shrink-0" />
                <span className="text-[9.5px] font-extrabold text-amber-500 leading-none">
                  {analysis.rainWarning && analysis.windAlert
                    ? 'Advisory: High winds & rain predicted.'
                    : analysis.rainWarning
                    ? 'Precipitation expected mid-week.'
                    : 'Gusty conditions expected this week.'}
                </span>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
export default WeatherAnalysis;
