import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import { ThemeContext } from "./ThemeContext";
import { translations } from "../translations";
import { styleThemes } from "../styleTheme";
function UserProfile() {
  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  const styles = styleThemes[theme];

  return (
    <div style={styles}>
      <h2>{translations[language].profile}</h2>
    </div>
  );
}

export default UserProfile;
