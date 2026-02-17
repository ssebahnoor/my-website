"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import ar from '../dictionaries/ar.json';
import en from '../dictionaries/en.json';

const LanguageContext = createContext<any>(null);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState('ar');
  const [dict, setDict] = useState(ar);

  // هذا الكود يتأكد من قلب اتجاه الموقع أول ما تتغير اللغة
  useEffect(() => {
    const direction = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = direction;
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    if (lang === 'ar') {
      setLang('en');
      setDict(en);
    } else {
      setLang('ar');
      setDict(ar);
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, dict, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);