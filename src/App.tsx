
import React from "react";
import { useThemeStore } from "./store/themeStore";

const App: React.FC = () => {

  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <div
      style={{
        backgroundColor: isDarkMode ? "#222" : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
   
      <h1>{isDarkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>


      <button onClick={toggleTheme} style={{ padding: "10px 20px", marginTop: "20px" }}>
        Toggle Theme
      </button>
    </div>
  );
};

export default App;
