import { useState } from "react";
import "./App.css";
import Header from "./Comps/Header";
import { LanguageProvider } from "./Comps/LanguageContext";
import { ThemeProvider } from "./Comps/ThemeContext";
import UserProfile from "./Comps/UserProfile";
import ControlsPanel from "./Comps/ControlsPanel";

function App() {
  return (
    <>
      <ThemeProvider>
        <LanguageProvider>
          <Header />
          <UserProfile />
          <ControlsPanel />
        </LanguageProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
