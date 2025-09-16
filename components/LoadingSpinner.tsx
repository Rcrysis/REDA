
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-12">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
      <p className="mt-4 text-lg text-indigo-300">L'IA écrit votre histoire...</p>
      <p className="text-sm text-slate-400">Cela peut prendre un moment.</p>
    </div>
  );
};

export default LoadingSpinner;
