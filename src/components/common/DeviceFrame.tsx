import React, { useState } from 'react';
import { Smartphone, Monitor, Sparkles } from 'lucide-react';

interface DeviceFrameProps {
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'full'>('mobile');

  return (
    <div className="min-h-screen bg-[#E5E7EB] flex flex-col items-center justify-center">
      {/* Desktop floating mode switcher bar (only visible on desktop) */}
      <div className="hidden lg:flex items-center gap-2 mb-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-stone-200 text-xs font-semibold z-50">
        <span className="text-stone-500 mr-1 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          Preview Mode:
        </span>
        <button
          onClick={() => setDeviceMode('mobile')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all ${
            deviceMode === 'mobile'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Mobile Device (iOS/Android)</span>
        </button>

        <button
          onClick={() => setDeviceMode('full')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all ${
            deviceMode === 'full'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Responsive View</span>
        </button>
      </div>

      {/* Main Container */}
      <div
        className={`w-full transition-all duration-300 ${
          deviceMode === 'mobile'
            ? 'max-w-[430px] min-h-[920px] bg-[#FAFAFA] sm:rounded-[44px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] sm:border-[8px] sm:border-stone-900 overflow-hidden relative'
            : 'max-w-xl min-h-screen bg-[#FAFAFA] shadow-xl relative'
        }`}
      >
        {children}
      </div>
    </div>
  );
};
