import React from 'react';
import { useApp } from '../../context/AppContext';
import { triggerHaptic } from '../../services/telegram';
import { Globe, Check, X } from 'lucide-react';

export const LanguageModal: React.FC = () => {
  const { showLanguageModal, setShowLanguageModal, language, setLanguage } = useApp();

  if (!showLanguageModal) return null;

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸', label: 'English' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺', label: 'Russian' },
    { code: 'es', name: 'Español', flag: '🇪🇸', label: 'Spanish' },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', label: 'Hindi' },
    { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', label: 'Indonesian' },
    { code: 'ar', name: 'العربية', flag: '🇦🇪', label: 'Arabic' },
  ];

  const handleSelectLanguage = (langName: string) => {
    triggerHaptic('medium');
    setLanguage(langName);
    setShowLanguageModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] max-w-sm w-full p-6 border border-amber-900/10 shadow-2xl space-y-4 relative">
        {/* Close Button */}
        <button
          onClick={() => {
            triggerHaptic('light');
            setShowLanguageModal(false);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1 pt-1">
          <div className="w-13 h-13 rounded-2xl bg-[#F6F0DC] border border-[#E9DFBE] flex items-center justify-center mx-auto text-sky-700 shadow-xs">
            <Globe className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Select Language
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Choose your preferred interface language.
          </p>
        </div>

        {/* Languages List */}
        <div className="space-y-2 pt-1">
          {languages.map((lang) => {
            const isSelected = language.toLowerCase() === lang.name.toLowerCase() || language.toLowerCase() === lang.label.toLowerCase();

            return (
              <button
                key={lang.code}
                onClick={() => handleSelectLanguage(lang.name)}
                className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'bg-[#FAF7EE] border-amber-400 font-bold shadow-xs'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{lang.flag}</span>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{lang.name}</div>
                    <div className="text-[10px] text-slate-500">{lang.label}</div>
                  </div>
                </div>

                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center text-slate-950">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
