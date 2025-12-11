import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  status: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ status }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm">
      <div className="relative">
        <div className="w-24 h-24 rounded-full border-t-4 border-l-4 border-indigo-500 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <Loader2 className="w-8 h-8 text-indigo-300 animate-pulse" />
        </div>
      </div>
      <h2 className="mt-8 text-2xl font-bold text-white animate-pulse">
        Sihir Yapılıyor...
      </h2>
      <p className="mt-2 text-slate-400 text-center max-w-md px-4">
        {status}
        <br />
        <span className="text-xs text-slate-500 mt-1 block">Bu işlem birkaç saniye sürebilir.</span>
      </p>
    </div>
  );
};

export default LoadingScreen;