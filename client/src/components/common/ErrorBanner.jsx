import React from 'react';

/**
 * COMPONENT: ErrorBanner
 * Display error messages
 */

const ErrorBanner = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <div className="bg-red-900 border-l-4 border-red-500 text-red-100 p-4 mb-6 rounded-lg flex justify-between items-center animate-shake">
      <div className="flex items-center gap-2">
        <span className="text-xl">⚠️</span>
        <p className="font-medium">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-red-300 hover:text-red-100 transition-colors"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorBanner;
