import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

    document.body.className = darkMode
      ? "dark-theme"
      : "light-theme";
  }, [darkMode]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Profile
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />

      <Route
        path="/Projects"
        element={
          <Projects
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />

      <Route
        path="/Gallery"
        element={
          <Gallery
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />
    </Routes>
  );
}

export default App;