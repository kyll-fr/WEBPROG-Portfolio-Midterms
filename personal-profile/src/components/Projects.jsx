import "./Projects.css";
import { Link } from "react-router-dom";

export default function Projects({ darkMode, setDarkMode }) {
  const projects = [
    {
      name: "Memorialis: Note Taking Website",
      description: "For USERDES. An application that lets users take and sort notes."
    },
    {
      name: "Jdgr-Blog Website",
      description: "For WEBPROG. A blog detailing my interests and hobbies."
    },
    {
      name: "The Long Road: A Choose-Your-Own-Adventure Text Game",
      description: "For INPROLA. An interactive text-based game that features an interactive story with multiple endings and an inventory system."
    },
    {
      name: "ForHire: A Job Application for Minorities",
      description: "For DASTRUC. An application that lets marginalized people find jobs with no discrimination."
    },
    {
      name: "Christmas Parol",
      description: "For COMPORG. A simple Christmas parol using an Arduino Uno, a breadboard, and LEDs."
    }
  ];

  return (
    <div className={`projects-page ${darkMode ? "dark" : "light"}`}>

      <div className="navbar">
        <img
          src="/deregene.png"
          alt=""
          className="nav-image1"
        />

        <Link to="/">Home</Link>
        <Link to="/Gallery">Gallery</Link>
        <Link to="/Feedback">Feedback</Link>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <img
          src="/khuu.png"
          alt="proj-pic2"
          className="nav-image2"
        />
      </div>

      <h1 className="projects-title">Projects</h1>

      <p className="projects-subtitle">
        I wish... that I also had the powers of the Qam.
        Either that, or that I could be a little better at archery...
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h2>{project.name}</h2>
            <p>{project.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
}