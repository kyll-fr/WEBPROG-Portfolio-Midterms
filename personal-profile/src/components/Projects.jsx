import "./Projects.css";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";

export default function Projects({ darkMode, setDarkMode }) {

  const [projects] = useState([
    {
      id: 1,
      name: "Memorialis: Note Taking Website",
      status: "Completed",
      description: "For USERDES. An application that lets users take and sort notes."
    },
    {
      id: 2,
      name: "Jdgr-Blog Website",
      status: "Completed",
      description: "For WEBPROG. A blog detailing my interests and hobbies."
    },
    {
      id: 3,
      name: "The Long Road: A Choose-Your-Own-Adventure Text Game",
      status: "Completed",
      description: "For INPROLA. An interactive text-based game that features an interactive story with multiple endings and an inventory system."
    },
    {
      id: 4,
      name: "ForHire: A Job Application for Minorities",
      status: "Completed",
      description: "For DASTRUC. An application that lets marginalized people find jobs with no discrimination."
    },
    {
      id: 5,
      name: "Portfolio Website",
      status: "Ongoing",
      description: "For WEBPROG. A website that features my personal information, projects, and gallery."
    }
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const completedCount = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const ongoingCount = projects.filter(
    (project) => project.status === "Ongoing"
  ).length;

  const visibleProjects = useMemo(() => {
    return projects.filter((project) => {
      const query = searchQuery.toLowerCase().trim();

      const matchesSearch =
        project.name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query);

      const matchesStatus =
        selectedStatus === "All"
          ? true
          : project.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [projects, searchQuery, selectedStatus]);

  return (
    <div className={`projects-page ${darkMode ? "dark" : "light"}`}>
      
      <div className="navbar">
        <img src={`${import.meta.env.BASE_URL}deregene.png`} className="nav-image1" />
        
        <Link to="/">Home</Link>
        
        <button className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        
        <Link to="/Gallery">Gallery</Link>
        
        <img src={`${import.meta.env.BASE_URL}khuu.png`} className="nav-image2" />
        </div>

      <h1 className="projects-title">Projects</h1>

      <p className="projects-subtitle">
        I wish... that I also had the powers of the Qam.
        Either that, or that I could be a little better at archery...
      </p>

      <div className="project-counts">
        <span>Completed: {completedCount}</span>
        <span>Ongoing: {ongoingCount}</span>
      </div>

      <div className="project-filter">

        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="All">All Projects</option>
          <option value="Completed">Completed</option>
          <option value="Ongoing">Ongoing</option>
        </select>

      </div>

      <div className="projects-grid">
        {visibleProjects.length > 0 ? (
          visibleProjects.map((project) => (
            <div key={project.id} className="project-card">

              <h2>{project.name}</h2>

              <p>{project.description}</p>

              <span className={`project-status ${project.status.toLowerCase()}`}>
                {project.status}
              </span>

            </div>
          ))
        ) : (
          <p className="no-projects">
            No projects found.
          </p>
        )}
      </div>

    </div>
  );
}