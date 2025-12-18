import { useAppContext } from "../../context/AppContext.jsx";

function ThemeToggleButton() {
  const { toggleTheme, theme } = useAppContext();

  return (
    <button className="btn-primary" onClick={toggleTheme}>
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}

export default ThemeToggleButton;
