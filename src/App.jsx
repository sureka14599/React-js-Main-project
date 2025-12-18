import BlogApp from "./components/Blog/BlogApp.jsx";
import TodoApp from "./components/Todo/TodoApp.jsx";
import ShopApp from "./components/Ecommerce/ShopApp.jsx";
import WeatherApp from "./components/Weather/WeatherApp.jsx";
import UserApp from "./components/Users/UserApp.jsx";
import { useAppContext } from "./context/AppContext.jsx";

function App() {
  const { toggleTheme, theme } = useAppContext();

  return (
    <div style={{ padding: "20px" }}>
      <button className="btn-primary" onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <BlogApp />
      <TodoApp />
      <ShopApp />
      <WeatherApp />
      <UserApp />
    </div>
  );
}

export default App;
