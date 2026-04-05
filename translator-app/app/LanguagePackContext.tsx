import { createContext, useContext, useState } from "react";

type Language = { code: string; label: string; };

const allLanguages: Language[] = [
  { code: "uk", label: "Українська" },
  { code: "en", label: "Англійська" },
  { code: "pl", label: "Польська" },
  { code: "cs", label: "Чеська" },
  { code: "de", label: "Німецька" },
  { code: "fr", label: "Французька" },
  { code: "es", label: "Іспанська" },
  { code: "it", label: "Італійська" },
];

type LanguagePackContextType = {
  allLanguages: Language[];
  installed: string[];
  install: (code: string) => void;
  uninstall: (code: string) => void;
  isInstalled: (code: string) => boolean;
};

const LanguagePackContext = createContext<LanguagePackContextType | undefined>(undefined);

export function LanguagePackProvider({ children }: { children: React.ReactNode }) {
  const [installed, setInstalled] = useState<string[]>(["uk", "en", "pl"]);

  const isInstalled = (code: string) => installed.includes(code);

  const install = (code: string) => {
    setInstalled((existing) => (existing.includes(code) ? existing : [...existing, code]));
  };

  const uninstall = (code: string) => {
    setInstalled((existing) => existing.filter((lang) => lang !== code));
  };

  const value = {
    allLanguages,
    installed,
    install,
    uninstall,
    isInstalled,
  };

  return <LanguagePackContext.Provider value={value}>{children}</LanguagePackContext.Provider>;
}

export function useLanguagePack() {
  const context = useContext(LanguagePackContext);
  if (!context) {
    throw new Error("useLanguagePack must be used within LanguagePackProvider");
  }
  return context;
}
