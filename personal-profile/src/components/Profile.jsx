import "./Profile.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Profile({ darkMode, setDarkMode }) {
  const [activeLink, setActiveLink] = useState("");

  return (
    <div className={`profile-page ${darkMode ? "dark" : "light"}`}>
      <div className="profile-container">

        <div className="banner">
          <img
            src="https://media1.tenor.com/m/VAUucyt8qMQAAAAC/jaadugar-jaadugar-sitara.gif"
            className="banner-image"
            alt="Banner"
          />
        </div>

        <div className="avatar-container">
          <img
            src="/khulan.png"
            alt="pfp"
            className="avatar"
          />
        </div>

        <div className="profile-info">
          <h1 className="profile-name">
            "This time, let <i>us</i> become the witches."
          </h1>

          <p className="profile-bio">
            It has been so frustrating merely sitting by and
            being protected until now, unable to do anything
            on account of my sex. But now, please forge me
            into the arrow that will defend everyone.
            Please watch over me as this daughter of the
            Merged—the most skilled of archers—brings down
            the wolf.
          </p>
        </div>

        <div className="button-grid">
          <Link to="/Projects" className="project-box">
            Projects
          </Link>

          <button
            className="project-box theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <Link to="/Gallery" className="project-box">
            Gallery
          </Link>
        </div>

        <div className="about-post">

          <div className="post-header">
            <img
              src="/khulan.png"
              alt="Profile"
              className="post-avatar"
            />

            <div className="post-user">
              <h3>Ferrer-Kyle</h3>
              <span>@kyll-fr · 12/9/26</span>
            </div>
          </div>

          <div className="post-content">
            <h2>About Me</h2>

            <p>
              <i>
                "Right now you don't know where you are..
                what is happening, or what is going to happen
                after this."
              </i>
            </p>

            <p>
              Hello!! My name is Kyle Cydney B. Ferrer, a 19 year old student who is on her 2nd year of studying BSIT in Asia Pacific College.
              You can contact me through <b style={{ color: '#CB7A77' }}>kbferrer@student.apc.edu.ph</b>, <b style={{ color: '#CB7A77' }}>ferrer.kylecydney@gmail.com</b>, or through <a href="https://www.linkedin.com/in/kyle-cydney-b-ferrer-541435378/" target="_blank" rel="noopener noreferrer" style={{ color: '#CB7A77', textDecoration: 'underline' }}>LinkedIn</a> for inquiries regarding my projects.
            </p>

            <h2>Soft Skills</h2>

              <p>- Willingness to Learn</p>
              <p>- Adaptability</p>
              <p>- Empathy</p>
              <p>- Creativity</p>

            <h2>Interests & Hobbies</h2>

            <p>
              I like drawing, reading, and playing video games. My favorite book is The Little Prince by Antoine de Saint-Exupery and anything that concerns history fascinates me!!
            </p>

            <p>
              <i>
                "But if you study and become wise...
                no matter what kind of trouble comes,
                you will know the best thing to do."
              </i>
            </p>
          </div>

          <div className="post-footer">
            <span>#personal blog</span>
            <span>#thnx for visiting</span>
          </div>
        </div>

      </div>
    </div>
  );
}