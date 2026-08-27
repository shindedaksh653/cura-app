import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Language = 'en' | 'hi' | 'es' | 'fr';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    healthVault: 'Encrypted Health Vault',
    uploadRecord: 'Upload New Medical Record',
    supportsFormat: 'Supports PDF, PNG, JPG up to 15MB',
    searchRecords: 'Search records or doctors...',
    medicines: 'Medicines & Prescriptions',
    settings: 'Settings & Preferences',
    darkMode: 'Dark Mode',
    language: 'Language',
  },
  hi: {
    healthVault: 'एन्क्रिप्टेड स्वास्थ्य वॉल्ट',
    uploadRecord: 'नया मेडिकल रिकॉर्ड अपलोड करें',
    supportsFormat: 'PDF, PNG, JPG 15MB तक समर्थित',
    searchRecords: 'रिकॉर्ड या डॉक्टर खोजें...',
    medicines: 'दवाइयां और नुस्खे',
    settings: 'सेटिंग्स और प्राथमिकताएं',
    darkMode: 'डार्क मोड',
    language: 'भाषा',
  },
  es: {
    healthVault: 'Bóveda de Salud Encriptada',
    uploadRecord: 'Subir Nuevo Registro Médico',
    supportsFormat: 'Soporta PDF, PNG, JPG hasta 15MB',
    searchRecords: 'Buscar registros o médicos...',
    medicines: 'Medicamentos y Recetas',
    settings: 'Configuración y Preferencias',
    darkMode: 'Modo Oscuro',
    language: 'Idioma',
  },
  fr: {
    healthVault: 'Coffre-fort Santé Chiffré',
    uploadRecord: 'Télécharger un Nouveau Dossier Médical',
    supportsFormat: 'Prend en charge PDF, PNG, JPG jusqu\'à 15 Mo',
    searchRecords: 'Rechercher des dossiers ou des médecins...',
    medicines: 'Médicaments et Ordonnances',
    settings: 'Paramètres et Préférences',
    darkMode: 'Mode Sombre',
    language: 'Langue',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem('app_theme') as Theme) || 'light';
  });

  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem('app_lang') as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_lang', lang);
  };

  const t = (key: string) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, language, setLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}