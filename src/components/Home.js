import React from "react";
import Welcome from "./Welcome";

function Home() {
  return (
    <div className="hero-section d-flex align-items-center fade-in container-fluid">
      <div className="hero-text">
        <Welcome name="Christine" />
        <p className="lead mt-3 hero-desc">
          I am an IT student at Central Luzon State University. I am passionate
          about developing websites and advancing my skills in programming.
        </p>
      </div>

      <div className="hero-image ms-auto">
        <img src="/images/prof.png" alt="Christine" className="profile-img" />
      </div>
    </div>
  );
}

export default Home;
