import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { WebsiteSettings, Language, Translation, SEOPage } from '../types';
import { defaultSettings, initialTranslations } from '../data/initialData';

interface AppContextType {
  language: 'en' | 'hi';
  setLanguage: (lang: 'en' | 'hi') => void;
  settings: WebsiteSettings;
  setSettings: (settings: WebsiteSettings) => void;
  translations: Translation[];
  t: (key: string) => string;
  seoPages: SEOPage[];
  adminUser: any;
  setAdminUser: (user: any) => void;
  trackClick: (metric_name: 'whatsapp_click' | 'call_click' | 'quote_click', details: string) => void;
  refreshSettings: () => void;
  theme: string;
  setTheme: (theme: string) => void;
  baseTheme: string;
  setBaseTheme: (theme: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<'en' | 'hi'>('en');
  const [settings, setSettings] = useState<WebsiteSettings>(defaultSettings);
  const [translations, setTranslations] = useState<Translation[]>(initialTranslations);
  const [seoPages, setSeoPages] = useState<SEOPage[]>([]);
  const [adminUser, setAdminUserState] = useState<any>(null);
  const [theme, setThemeState] = useState<string>('red');
  const [baseTheme, setBaseThemeState] = useState<string>('light');

  // Helper to apply theme classes directly to document.documentElement
  const applyThemeClasses = (themeName: string, baseThemeName: string) => {
    const root = document.documentElement;
    const classesToRemove: string[] = [];
    root.classList.forEach(className => {
      if (className.startsWith('theme-') || className.startsWith('mode-')) {
        classesToRemove.push(className);
      }
    });
    classesToRemove.forEach(className => root.classList.remove(className));
    root.classList.add(`theme-${themeName}`);
    root.classList.add(`mode-${baseThemeName}`);
  };

  // Load language preference from local storage
  useEffect(() => {
    const savedLang = localStorage.getItem('paramox_lang');
    if (savedLang === 'hi' || savedLang === 'en') {
      setLanguageState(savedLang);
    }

    const savedAuth = localStorage.getItem('paramox_admin');
    if (savedAuth) {
      try {
        setAdminUserState(JSON.parse(savedAuth));
      } catch (e) {
        localStorage.removeItem('paramox_admin');
      }
    }

    const savedTheme = localStorage.getItem('paramox_theme') || 'red';
    const savedBaseTheme = localStorage.getItem('paramox_base_theme') || 'light';
    
    setThemeState(savedTheme);
    setBaseThemeState(savedBaseTheme);
    applyThemeClasses(savedTheme, savedBaseTheme);

    refreshSettings();
  }, []);

  const refreshSettings = useCallback(() => {
    // Fetch settings and translations from backend
    axios.get('/api/settings')
      .then(res => {
        if (res.data && res.data.company_name) {
          setSettings(res.data);
        }
      })
      .catch(err => console.log('Error obtaining settings:', err));

    axios.get('/api/languages')
      .then(res => {
        if (res.data && res.data.translations) {
          setTranslations(res.data.translations);
        }
      })
      .catch(err => console.log('Error obtaining lang translations:', err));

    axios.get('/api/seopages')
      .then(res => {
        if (res.data) {
          setSeoPages(res.data);
        }
      })
      .catch(err => console.log('Error obtaining SEO pages info:', err));
  }, []);

  const setLanguage = useCallback((lang: 'en' | 'hi') => {
    setLanguageState(lang);
    localStorage.setItem('paramox_lang', lang);
  }, []);

  const setAdminUser = useCallback((user: any) => {
    setAdminUserState(user);
    if (user) {
      localStorage.setItem('paramox_admin', JSON.stringify(user));
    } else {
      localStorage.removeItem('paramox_admin');
    }
  }, []);

  const trackClick = useCallback((metric_name: 'whatsapp_click' | 'call_click' | 'quote_click', details: string) => {
    axios.post('/api/analytics', { metric: metric_name, details })
      .catch(err => console.log('Click logging error:', err));
  }, []);

  const setTheme = useCallback((newTheme: string) => {
    setThemeState(newTheme);
    localStorage.setItem('paramox_theme', newTheme);
    applyThemeClasses(newTheme, baseTheme);
  }, [baseTheme]);

  const setBaseTheme = useCallback((newBaseTheme: string) => {
    setBaseThemeState(newBaseTheme);
    localStorage.setItem('paramox_base_theme', newBaseTheme);
    applyThemeClasses(theme, newBaseTheme);
  }, [theme]);

  const t = (key: string): string => {
    const item = translations.find(x => x.key === key);
    if (!item) return key;
    return item[language] || item['en'] || key;
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      settings,
      setSettings,
      translations,
      t,
      seoPages,
      adminUser,
      setAdminUser,
      trackClick,
      refreshSettings,
      theme,
      setTheme,
      baseTheme,
      setBaseTheme
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be utilized inside AppProvider');
  }
  return context;
}
