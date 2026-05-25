import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-6 flex flex-col gap-6 animate-pulse">
      
      {/* Search Result Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Weather Card Skeleton */}
        <div className="lg:col-span-1 h-80 rounded-3xl glass-panel border border-white/20 dark:border-white/5 p-6 flex flex-col justify-between skeleton-shimmer">
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-2">
              <div className="w-32 h-6 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
              <div className="w-20 h-4 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
            </div>
            <div className="w-14 h-14 bg-slate-300 dark:bg-slate-800 rounded-2xl"></div>
          </div>
          
          <div className="my-4">
            <div className="w-24 h-14 bg-slate-300 dark:bg-slate-800 rounded-2xl"></div>
            <div className="w-28 h-5 bg-slate-300 dark:bg-slate-800 rounded-lg mt-2"></div>
          </div>

          <div className="flex gap-2">
            <div className="w-16 h-4 bg-slate-300 dark:bg-slate-800 rounded"></div>
            <div className="w-16 h-4 bg-slate-300 dark:bg-slate-800 rounded"></div>
          </div>
        </div>

        {/* Weather Details and Analytics Skeleton */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Details 2x3 Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-28 rounded-2xl glass-panel border border-white/20 dark:border-white/5 p-4 flex flex-col justify-between skeleton-shimmer"
              >
                <div className="flex justify-between items-start">
                  <div className="w-16 h-4 bg-slate-300 dark:bg-slate-800 rounded"></div>
                  <div className="w-6 h-6 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
                </div>
                <div className="w-20 h-7 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* 7-Day Trend Analytics Panel Skeleton */}
      <div className="h-64 rounded-3xl glass-panel border border-white/20 dark:border-white/5 p-6 flex flex-col gap-4 skeleton-shimmer">
        <div className="w-48 h-6 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-full bg-slate-300 dark:bg-slate-800 rounded-2xl md:col-span-2"></div>
          <div className="h-full flex flex-col gap-2 justify-between">
            <div className="h-8 bg-slate-300 dark:bg-slate-800 rounded-xl"></div>
            <div className="h-8 bg-slate-300 dark:bg-slate-800 rounded-xl"></div>
            <div className="h-8 bg-slate-300 dark:bg-slate-800 rounded-xl"></div>
          </div>
        </div>
      </div>

      {/* Forecast Section Skeleton */}
      <div className="flex flex-col gap-3">
        <div className="w-40 h-6 bg-slate-300 dark:bg-slate-800 rounded-lg"></div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="h-44 rounded-2xl glass-panel border border-white/20 dark:border-white/5 p-4 flex flex-col items-center justify-between skeleton-shimmer"
            >
              <div className="w-16 h-4 bg-slate-300 dark:bg-slate-800 rounded"></div>
              <div className="w-10 h-10 bg-slate-300 dark:bg-slate-800 rounded-full my-2"></div>
              <div className="w-12 h-5 bg-slate-300 dark:bg-slate-800 rounded"></div>
              <div className="w-14 h-3 bg-slate-300 dark:bg-slate-800 rounded mt-1"></div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
export default Loader;
