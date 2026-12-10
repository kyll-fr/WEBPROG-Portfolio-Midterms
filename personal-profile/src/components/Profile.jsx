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
              wassup
            </p>

            <h2>Interests & Hobbies</h2>

            <ul>
              <li>Drawing</li>
              <li>Reading</li>
              <li>History</li>
              <li>Playing Games</li>
            </ul>

            <h2>Notes</h2>

            <p>
              If it wasn't obvious, this entire personal
              profile is based on Khulan Khatun!!
              She is a real historical figure that was
              interpreted in <i>Jaadugar</i> as a young,
              headstrong step-daughter to Toregene, first
              regent of the Mongol Empire, who married the
              Great Khan for the sake of her tribe.
            </p>

            <p>
              By combining my interests and working on
              academics, I was able to have fun!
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