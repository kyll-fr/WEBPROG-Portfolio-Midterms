import { Link } from "react-router-dom";
import "./Gallery.css";

export default function Gallery({ darkMode, setDarkMode }) {
  const images = [
    {
      id: 1,
      src: `${import.meta.env.BASE_URL}1.png`
    },
    {
      id: 2,
      src: `${import.meta.env.BASE_URL}2.png`
    },
    {
      id: 3,
      src: `${import.meta.env.BASE_URL}3.png`
    },
    {
      id: 4,
      src: `${import.meta.env.BASE_URL}4.jpg`
    },
    {
      id: 5,
      src: `${import.meta.env.BASE_URL}5.png`
    },
    {
      id: 6,
      src: `${import.meta.env.BASE_URL}6.png`
    }
  ];

  return (
    <div className={`gallery-page ${darkMode ? "dark" : "light"}`}>

     <div className="navbar">
      <img src={`${import.meta.env.BASE_URL}deregene.png`} className="nav-image1" alt="" />
      
      <Link to="/">Home</Link>
      
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        
        <Link to="/projects">Projects</Link>
        
        <img src={`${import.meta.env.BASE_URL}khuu.png`} className="nav-image2" alt="" />
        </div>

      <h1 className="gallery-title">Gallery</h1>

      <p className="gallery-subtitle">
        There's that star in the northern sky that doesn't move,
        right? Well, there's a massive hole under that star!
      </p>

      <div className="gallery-grid">
        {images.map((image) => (
          <div key={image.id} className="gallery-card">
            <img src={image.src}className="gallery-image"/>
          </div>
        ))}
        
      </div>
    </div>
  );
}