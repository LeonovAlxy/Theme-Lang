import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import { ThemeContext } from "./ThemeContext";
import { translations } from "../translations";
import { styleThemes } from "../styleTheme";
function Header() {
  const { language } = useContext(LanguageContext);
  const { theme } = useContext(ThemeContext);
  const styles = styleThemes[theme];
  return (
    <div style={styles}>
      <h1>{translations[language].welcome}</h1>
    </div>
  );
}
export default Header;
