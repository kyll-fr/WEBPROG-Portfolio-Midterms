import "./Profile.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Profile() {
  const [activeLink, setActiveLink] = useState("");

  const websites = [
    { name: "Google", url: "https://www.google.com" },
    { name: "Copilot", url: "https://tinyurl.com/562uyv3x" },
    { name: "ChatGPT", url: "https://chatgpt.com/s/p_6b19496527dc8191b8724ab2941ee8b8" }
  ];

  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="banner">
          <img src="https://media1.tenor.com/m/VAUucyt8qMQAAAAC/jaadugar-jaadugar-sitara.gif" className="banner-image"/>
        </div>

        <div className="avatar-container">
          <img src="/khulan.png" alt="pfp" className="avatar"/>
        </div>

        <div className="profile-info">
          <h1 className="profile-name">
            "This time, let <i>us</i> become the witches."
          </h1>

          <p className="profile-bio">
            It has been so frustrating merely sitting by and being protected
            until now, unable to do anything on account of my sex.
            But now, please forge me into the arrow that will defend everyone.
            Please watch over me as this daughter of the Merged—the most
            skilled of archers—brings down the wolf.
          </p>
        </div>

        <div className="button-grid">
          <Link to="/Projects" className="project-box">Projects</Link>
          <Link to="/Gallery" className="project-box">Gallery</Link>
        </div>

        <div className="about-post">

          <div className="post-header">
            <img src="/khulan.png" alt="Profile" className="post-avatar"/>

            <div className="post-user">
              <h3>Ferrer-Kyle</h3>
              <span>@kyll-fr · 12/9/26</span>
            </div>
          </div>

          <div className="post-content">
            <h2>About Me</h2>

            <p>
              <i>
                "Right now you don't know where you are.. what is happening,
                or what is going to happen after this."
              </i>
            </p>

            <p>
              Hi!! My name is Kyle Cydney B. Ferrer and as of writing this,
              I am a 19 year old studying in their second year of BSIT in
              Asia Pacific College :D
              If you wish to contact me, you can send me an email through
              <b> kbferrer@student.apc.edu.ph </b> or
              <b> ferrer.kylecydney@gmail.com </b> for inquiries or so!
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
              If it wasn't obvious, this entire personal profile is based
              on Khulan Khatun!!
              She is a real historical figure that was interpreted in
              <i> Jaadugar </i> as a young, headstrong step-daughter to
              Toregene, first regent of the Mongol Empire, who married
              the Great Khan for the sake of her tribe.
              By combining my interests and working on academics,
              I was able to have fun!
            </p>

            <p>
              <i>
                "But if you study and become wise... no matter what kind
                of trouble comes, you will know the best thing to do."
              </i>
            </p>
          </div>

          <div className="post-footer">
            <span>#personal blog</span>
            <span>#thnx for visiting</span>
          </div>

        </div>

        <div className="website-section">
          <h2>Tools Used</h2>

          <div className="website-buttons">
            {websites.map((site) => (
              <button key={site.name} className="website-button" onClick={() => setActiveLink(
                activeLink === site.name ? "" : site.name
              )
            }>{site.name}
              </button>
            ))}
          </div>

          {websites.map((site) => (
            activeLink === site.name && (
              <div className="website-link" key={site.name}>
                <span>{site.name}: </span>

                <a href={site.url} target="_blank" rel="noopener noreferrer"
                >{site.url}
                </a>
              </div>
            )
          ))}

        </div>
      </div>
    </div>
  );
}