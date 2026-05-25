import React from 'react';
import { FiAlertTriangle, FiKey, FiMapPin, FiRefreshCw } from 'react-icons/fi';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  const isApiKeyError = message.toLowerCase().includes('api key') || message.toLowerCase().includes('unauthorized api key');
  const isNotFoundError = message.toLowerCase().includes('not found');

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 px-4 py-8 rounded-3xl glass-panel border border-red-500/20 dark:border-red-500/10 shadow-xl flex flex-col items-center text-center animate-fade-in">
      
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-red-500/10 text-red-500 mb-4">
        {isApiKeyError ? (
          <FiKey className="w-8 h-8 animate-pulse" />
        ) : isNotFoundError ? (
          <FiMapPin className="w-8 h-8" />
        ) : (
          <FiAlertTriangle className="w-8 h-8 animate-bounce" />
        )}
      </div>

      {/* Headline */}
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
        {isApiKeyError
          ? 'API Key Configuration Required'
          : isNotFoundError
          ? 'Location Not Found'
          : 'Failed to Retrieve Weather'}
      </h3>

      {/* Description */}
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 max-w-md mb-6 leading-relaxed">
        {message}
      </p>

      {/* Developer Instruction Block for API Key issues */}
      {isApiKeyError && (
        <div className="w-full text-left p-4 rounded-2xl bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800/50 mb-6 font-mono text-xs text-slate-600 dark:text-slate-300">
          <p className="font-bold text-sky-500 dark:text-sky-400 mb-1.5">// To resolve this:</p>
          <p className="mb-1">1. Sign up for a free account at <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer" className="underline text-sky-400 hover:text-sky-500">openweathermap.org</a>.</p>
          <p className="mb-1">2. Wait ~10 minutes for your new key to activate.</p>
          <p className="mb-1">3. Create a <span className="font-bold">.env</span> file in the project root.</p>
          <p>4. Add: <span className="font-bold text-indigo-400">VITE_OPENWEATHER_API_KEY=your_key_here</span></p>
        </div>
      )}

      {/* Retry Action */}
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-200/80 hover:bg-slate-300/80 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-all shadow active:scale-95 cursor-pointer"
        >
          <FiRefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};
export default ErrorMessage;
