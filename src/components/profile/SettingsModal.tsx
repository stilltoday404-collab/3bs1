import React, { useState } from 'react';
import {
  X,
  Settings,
  Bell,
  Globe,
  Moon,
  Sun,
  Laptop,
  CheckCircle2,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { AppSettings, UserProfile } from '../../types';

interface SettingsModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
  onSaveSettings: (settings: AppSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  user,
  onClose,
  onSaveSettings,
}) => {
  const currentSettings: AppSettings = user.settings || {
    pushNotifications: true,
    language: 'English',
    darkMode: 'Auto (System)',
  };

  const [pushEnabled, setPushEnabled] = useState(currentSettings.pushNotifications);
  const [language, setLanguage] = useState<'English' | 'Malayalam'>(currentSettings.language);
  const [darkMode, setDarkMode] = useState<'Auto (System)' | 'Light' | 'Dark'>(currentSettings.darkMode);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleSave = () => {
    const updated: AppSettings = {
      pushNotifications: pushEnabled,
      language,
      darkMode,
    };
    onSaveSettings(updated);
    showToast('Settings saved successfully!');
    setTimeout(() => {
      onClose();
    }, 600);
  };

  return (
    <div
      id="settings-modal-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto animate-slide-up relative">
        {/* Toast */}
        {toastMessage && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
              <Settings className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-stone-900">App Settings</h2>
              <p className="text-xs text-stone-500">Configure notifications, language & theme</p>
            </div>
          </div>

          <button
            id="settings-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Option 1: Push Notifications (Slide button / Toggle switch type) */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-amber-600">
                <Bell className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-stone-900">Push Notifications</h4>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  {pushEnabled ? 'Enabled — Get order & offer alerts' : 'Disabled'}
                </p>
              </div>
            </div>

            {/* Slide Button Toggle */}
            <button
              type="button"
              id="settings-push-toggle"
              onClick={() => setPushEnabled(!pushEnabled)}
              className={`w-12 h-6.5 rounded-full p-1 transition-colors duration-300 ease-in-out cursor-pointer flex items-center ${
                pushEnabled ? 'bg-amber-400 justify-end' : 'bg-stone-300 justify-start'
              }`}
              aria-label="Toggle Push Notifications"
            >
              <div className="w-5 h-5 rounded-full bg-stone-950 shadow-md transform transition-transform" />
            </button>
          </div>

          {/* Option 2: Language (English or Malayalam button type) */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-amber-600">
                <Globe className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-stone-900">Language</h4>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Selected: <span className="font-bold text-stone-900">{language}</span>
                </p>
              </div>
            </div>

            {/* Button Type Selector: English or Malayalam */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                id="lang-btn-english"
                onClick={() => setLanguage('English')}
                className={`py-2.5 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  language === 'English'
                    ? 'bg-amber-400 text-stone-950 border-amber-400 font-black shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                {language === 'English' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                <span>English</span>
              </button>

              <button
                type="button"
                id="lang-btn-malayalam"
                onClick={() => setLanguage('Malayalam')}
                className={`py-2.5 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  language === 'Malayalam'
                    ? 'bg-amber-400 text-stone-950 border-amber-400 font-black shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                {language === 'Malayalam' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                <span>മലയാളം (Malayalam)</span>
              </button>
            </div>
          </div>

          {/* Option 3: Dark Mode: Auto (System) button type */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200/80 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-amber-600">
                <Laptop className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-stone-900">Dark Mode</h4>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Appearance: <span className="font-bold text-stone-900">{darkMode}</span>
                </p>
              </div>
            </div>

            {/* Button Type Selector: Auto (System) / Light / Dark */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                type="button"
                id="darkmode-btn-auto"
                onClick={() => setDarkMode('Auto (System)')}
                className={`py-2 px-2 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                  darkMode === 'Auto (System)'
                    ? 'bg-amber-400 text-stone-950 border-amber-400 font-black shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Laptop className="w-4 h-4" />
                <span>Auto (System)</span>
              </button>

              <button
                type="button"
                id="darkmode-btn-light"
                onClick={() => setDarkMode('Light')}
                className={`py-2 px-2 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                  darkMode === 'Light'
                    ? 'bg-amber-400 text-stone-950 border-amber-400 font-black shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>Light</span>
              </button>

              <button
                type="button"
                id="darkmode-btn-dark"
                onClick={() => setDarkMode('Dark')}
                className={`py-2 px-2 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                  darkMode === 'Dark'
                    ? 'bg-amber-400 text-stone-950 border-amber-400 font-black shadow-2xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          {/* App Info Footer */}
          <div className="px-1 py-2 text-center text-stone-500 text-[11px] space-y-0.5">
            <p className="font-semibold text-stone-700">3BS Bags India App v2.4.0</p>
            <p>Built for creators, professionals & travelers</p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              id="settings-cancel-btn"
              onClick={onClose}
              className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold py-3 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              id="settings-save-btn"
              onClick={handleSave}
              className="bg-amber-400 hover:bg-amber-500 text-stone-950 font-black text-xs py-3 rounded-xl shadow-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
