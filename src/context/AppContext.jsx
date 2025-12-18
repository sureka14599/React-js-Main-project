import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [unit, setUnit] = useState("celsius");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  const toggleUnit = () => {
    setUnit(prev => (prev === "celsius" ? "fahrenheit" : "celsius"));
  };

  useEffect(() => {
    document.body.className = "";
    document.body.classList.add(`${theme}-theme`);
  }, [theme]);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, unit, toggleUnit }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
