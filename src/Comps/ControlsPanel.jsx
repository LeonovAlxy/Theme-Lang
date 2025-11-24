import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import { ThemeContext } from "./ThemeContext";
import { translations } from "../translations";
function ControlsPanel() {
  const { language, toggleLanguage } = useContext(LanguageContext);
  const { toggleTheme } = useContext(ThemeContext);
  return (
    <>
      <button onClick={toggleLanguage}>
        {translations[language].changeLang}
      </button>
      <button onClick={toggleTheme}>
        {translations[language].changeTheme}
      </button>
    </>
  );
}
export default ControlsPanel;
