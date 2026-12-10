import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import TumblrProfile from "./components/Profile";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Info from "./components/Feedback";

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
          <TumblrProfile
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />

      <Route
        path="/projects"
        element={
          <Projects
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />

      <Route
        path="/gallery"
        element={
          <Gallery
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />

      <Route
        path="/info"
        element={
          <Info
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        }
      />
    </Routes>
  );
}

export default App;