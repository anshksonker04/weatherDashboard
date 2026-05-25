import React from 'react';
import { FiClock, FiX, FiTrash2 } from 'react-icons/fi';

interface RecentSearchesProps {
  searches: string[];
  onSelect: (city: string) => void;
  onRemove: (city: string) => void;
  onClearAll: () => void;
}

export const RecentSearches: React.FC<RecentSearchesProps> = ({
  searches,
  onSelect,
  onRemove,
  onClearAll,
}) => {
  if (searches.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-4 px-1 flex flex-col gap-2 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500">
        <div className="flex items-center gap-1.5">
          <FiClock className="w-3.5 h-3.5" />
          <span>Recently Viewed Cities</span>
        </div>
        <button
          onClick={onClearAll}
          className="flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer"
          title="Clear all recent searches"
          id="clear-all-recents"
        >
          <FiTrash2 className="w-3 h-3" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Pills Container */}
      <div className="flex flex-wrap gap-2 py-0.5 overflow-x-auto no-scrollbar scroll-smooth">
        {searches.map((city, idx) => (
          <div
            key={`${city}-${idx}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel glass-panel-hover text-xs font-semibold text-slate-700 dark:text-slate-200 border border-white/20 dark:border-white/5 shadow-sm group"
          >
            <button
              onClick={() => onSelect(city)}
              className="text-left select-none hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
            >
              {city}
            </button>
            <button
              onClick={() => onRemove(city)}
              className="p-0.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
              aria-label={`Remove ${city}`}
            >
              <FiX className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
