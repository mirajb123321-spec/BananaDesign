
import React from 'react';

interface LoadingOverlayProps {
  message: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-2 border-4 border-amber-300/10 rounded-full animate-pulse"></div>
      </div>
      <p className="text-xl font-medium text-amber-500 animate-pulse tracking-wide">{message}</p>
      <p className="mt-2 text-gray-400 text-sm">Magic takes a moment...</p>
    </div>
  );
};

export default LoadingOverlay;
