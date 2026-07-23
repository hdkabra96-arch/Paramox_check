import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Droplet, X, Check, Palette, Sun, Moon, Zap, ShieldAlert } from 'lucide-react';

export default function ThemeSwitcher() {
  const { theme, setTheme, baseTheme, setBaseTheme, t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Hide theme switcher inside Admin layout to prevent visual noise
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const baseThemesList = [
    {
      id: 'light',
      name: 'Pure Light',
      desc: 'Crisp slate high-contrast default',
      icon: Sun,
      color: '#f8fafc'
    },
    {
      id: 'dark',
      name: 'Classic Dark',
      desc: 'Industrial slate mode',
      icon: Moon,
      color: '#0b0f19'
    },
    {
      id: 'oled',
      name: 'OLED Black',
      desc: 'Absolute pitch-black',
      icon: Zap,
      color: '#000000'
    },
    {
      id: 'cyber',
      name: 'Cyber Bronze',
      desc: 'Retro hazard warning theme',
      icon: ShieldAlert,
      color: '#0c0a09'
    }
  ];

  const themesList = [
    {
      id: 'red',
      name: 'Red: High Temp Synthetic',
      color: '#ef4444'
    },
    {
      id: 'amber',
      name: 'Amber: Heavy Base Stock',
      color: '#f59e0b'
    },
    {
      id: 'blue',
      name: 'Blue: Marine Turbine',
      color: '#3b82f6'
    },
    {
      id: 'emerald',
      name: 'Emerald: Bio Synthetic',
      color: '#10b981'
    },
    {
      id: 'indigo',
      name: 'Indigo: Aerospace Superfluid',
      color: '#6366f1'
    },
    {
      id: 'rose',
      name: 'Rose: Thermal Extreme Warning',
      color: '#f43f5e'
    }
  ];

  return (
    <div id="theme-switcher-container" className="fixed top-1/2 -translate-y-1/2 right-0 z-50 flex items-center">
      {/* Dynamic Slide-out Customized Control Drawer */}
      <div 
        className={`h-auto w-72 bg-slate-950/95 backdrop-blur-md border border-slate-800 rounded-l-2xl p-5 shadow-2xl transition-all duration-300 ease-out flex flex-col justify-between max-h-[85vh] overflow-y-auto ${
          isOpen ? 'translate-x-0 opacity-100' : 'translate-x-[102%] opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-5 font-sans">
          {/* Header Title Accent */}
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <div className="flex items-center gap-2">
              <Palette size={16} className="text-amber-500 animate-spin-slow" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                {t('Formula Grade Themes') || 'Formula Grade Themes'}
              </h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
              aria-label="Close theme window"
            >
              <X size={14} />
            </button>
          </div>

          {/* Section 1: Base Themes (Dark, Light, OLED, Cyber) */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
              1. {t('Contrast Layout') || 'Base Theme Mode'}
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {baseThemesList.map((item) => {
                const active = baseTheme === item.id;
                const IconComp = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setBaseTheme(item.id)}
                    className={`flex flex-col items-start gap-1 p-2.5 rounded-xl border transition-all text-left cursor-pointer ${
                      active 
                        ? 'bg-slate-900/90 border-amber-500 text-white shadow shadow-amber-500/5' 
                        : 'bg-slate-900/20 border-slate-850 text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <IconComp size={14} className={active ? 'text-amber-500' : 'text-slate-400'} />
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-amber-500 block" />}
                    </div>
                    <span className="text-[10px] font-sans font-bold leading-tight mt-1">
                      {t(item.name) || item.name}
                    </span>
                    <span className="text-[8px] text-slate-500 leading-normal font-sans">
                      {t(item.desc) || item.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Accent Fluid Colors */}
          <div className="space-y-3 pt-2">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 border-t border-slate-900 pt-3">
              2. {t('Lube Grade Accent') || 'Lube Grade Accent'}
            </h4>
            
            <p className="text-[9px] text-slate-450 leading-normal font-sans">
              {t('Customize Lubricant Color Grade Settings') || 'Select mineral dye color preset representing formula grade specs.'}
            </p>

            <div className="space-y-2">
              {themesList.map((item) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTheme(item.id)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl border transition-all text-left text-xs font-medium cursor-pointer ${
                      active 
                        ? 'bg-slate-900 border-amber-500 text-white font-bold shadow shadow-amber-500/5' 
                        : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:bg-slate-900 hover:text-slate-250 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span 
                        style={{ backgroundColor: item.color }} 
                        className="h-3 w-3 rounded-full border border-slate-950 block shadow-sm flex-shrink-0" 
                      />
                      <span className="font-sans text-[11px] leading-snug">{t(item.name) || item.name}</span>
                    </div>
                    {active && (
                      <Check size={12} className="text-amber-500 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer info snippet */}
        <div className="mt-5 pt-3 border-t border-slate-900 flex justify-between items-center text-[8px] text-slate-550 font-mono">
          <span>PARAMOX DYNAMIC</span>
          <span>SYSTEM v1.3</span>
        </div>
      </div>

      {/* Trigger floating latch button on edge of right site */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col items-center justify-center h-14 w-11 rounded-l-xl bg-slate-950 border border-slate-800 border-r-0 text-amber-500 shadow-xl hover:text-white hover:bg-slate-900 transition-all group select-none cursor-pointer"
        title="Change Mineral Theme"
        aria-label="Change Mineral Theme"
      >
        <Droplet size={18} className="animate-pulse text-amber-500 group-hover:scale-110 group-hover:text-amber-400 transition-all fill-amber-500/10" />
        <span className="text-[7px] uppercase tracking-widest font-mono font-bold mt-1 scale-90">THEME</span>
      </button>
    </div>
  );
}
