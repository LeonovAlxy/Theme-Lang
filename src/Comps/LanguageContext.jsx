import { createContext, useState } from "react";

const LanguageContext = createContext();

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");
  console.log(language);
  const toggleLanguage = () => {
    language === "en" ? setLanguage("ru") : setLanguage("en");
    console.log(language);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
export { LanguageContext, LanguageProvider };
