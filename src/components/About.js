import React, { useState } from 'react';

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="container about-section fade-in">
      <h3 className="section-title">About Me</h3>
      <div className="row align-items-center">
        <div className="col-md-4 text-center">
          <img src="/images/prof.png" alt="Christine" className="about-img rounded" />
        </div>

        <div className="col-md-8">
          <div className="about-card">
            <p>
              I am currently pursuing a Bachelor of Science in Information
              Technology at Central Luzon State University. I have a strong passion
              for web development and technology. Throughout my academic journey, I
              have gained experience building websites and web applications using
              HTML, CSS, JavaScript, PHP, and MySQL.
            </p>

            {showMore && (
              <p>
                Beyond academics, I consider myself a curious and creative person who
                enjoys exploring new tools and design trends. I value continuous
                learning and love challenging myself with projects that push my skills
                further. I’m also collaborative, resourceful, and detail-oriented—traits
                that help me balance both technical work and creative design. <br /><br />
                In my free time, I like improving my skills in designing for frontend skills. 
                My goal is to grow into a versatile IT professional
                who can contribute to both development and design.
              </p>
            )}

            <button
              className="btn btn-outline-light btn-sm mt-2"
              onClick={() => setShowMore(!showMore)}>
              {showMore ? "Read Less" : "Read More"}
            </button>
          </div>

          <h5 className="mt-4">Programming Languages & Design Tools</h5>
          <div className="tools-grid">
            <div className="tool-box"><img src="/images/html.png" alt="HTML" /><p>HTML</p></div>
            <div className="tool-box"><img src="/images/css.png" alt="CSS" /><p>CSS</p></div>
            <div className="tool-box"><img src="/images/js.png" alt="JavaScript" /><p>JavaScript</p></div>
            <div className="tool-box"><img src="/images/php.png" alt="PHP" /><p>PHP</p></div>
            <div className="tool-box"><img src="/images/laravel.png" alt="Laravel" /><p>Laravel</p></div>
            <div className="tool-box"><img src="/images/mysql.png" alt="MySQL" /><p>MySQL</p></div>
            <div className="tool-box"><img src="/images/figma.png" alt="Figma" /><p>Figma</p></div>
            <div className="tool-box"><img src="/images/ps.png" alt="Photoshop" /><p>Photoshop</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
