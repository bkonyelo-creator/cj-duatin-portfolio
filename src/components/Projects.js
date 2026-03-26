import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Web-Based Record Management System",
    description:
      "The Web-Based Record Management System is a capstone project developed to modernize the record-keeping process of NCIP in Nueva Ecija. The system addresses inefficiencies of manual, paper-based processes by providing a secure, centralized, and user-friendly digital platform.",
    tags: ["HTML", "CSS", "JAVASCRIPT", "PHP (LARAVEL)", "MySQL"],
    images: [
      "/images/ncip-nuevaecija.site_.png",
      "/images/ncip1.png",
      "/images/ncip2.png",
      "/images/ncip3.png",
      "/images/ncip4.png",
    ],
  },
  {
    id: 2,
    title: "Restaurant Reservation System",
    description:
      "A system to reserve restaurant tables and view reservation details. Users can select table size, date, and confirm booking. Admin can manage reservations.",
    tags: ["HTML", "CSS", "PHP", "MySQL"],
    images: [
      "/images/restaurant_reservation.png",
      "/images/resto2.png",
      "/images/resto3.png",
      "/images/resto4.png",
      "/images/resto5.png",
    ],
  },
  {
    id: 3,
    title: "Cat Cafe Website",
    description:
      "A responsive and modern website for a Cat Cafe, built with HTML, CSS, Bootstrap, and JavaScript. It showcases the cafe’s products, coffee selections, snacks, and the cats that customers can meet. The design highlights a user-friendly navigation bar, sticky header, and visually appealing layout to give visitors an inviting online experience.",
    tags: ["HTML", "BOOTSTRAP", "CSS", "JAVASCRIPT"],
    images: [
      "/images/cafe1.png",
      "/images/cafe2.png",
      "/images/cafe3.png",
      "/images/cafe4.png",
      "/images/cafe5.png",
    ],
  },
  {
    id: 4,
    title: "Web Application Car Reservation System",
    description:
      "The Car Reservation System simplifies booking and managing car rentals. Users can browse available cars, view details, and reserve vehicles online.",
    tags: ["HTML", "CSS", "JAVASCRIPT", "PHP (OOP)"],
    images: [
      "/images/car_reservation.png",
      "/images/car1.png",
      "/images/car2.png",
      "/images/car3.png",
      "/images/car4.png",
    ],
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="container projects-section fade-in">
      <h3 className="section-title text-center mb-4">My Projects</h3>

      {/* Project Grid */}
      <div className="row">
        {projects.map((p) => (
          <div key={p.id} className="col-md-4 mb-4">
            <div className="project-box" onClick={() => setSelectedProject(p)}>
              <img src={p.images[0]} alt={p.title} className="project-img" />
              <div className="overlay">
                <h5>{p.title}</h5>
                <p>{p.description.substring(0, 50)}...</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal with Bootstrap Carousel */}
      {selectedProject && (
        <div className="custom-modal">
          <div className="modal-content-box">
            <button className="close-btn" onClick={() => setSelectedProject(null)}>  &times; </button>

            {/* Bootstrap Carousel */}
            <div id="projectCarousel" className="carousel slide" data-bs-ride="carousel">
              <div className="carousel-inner">
                {selectedProject.images.map((img, index) => (
                  <div key={index} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                    <img src={img} className="d-block w-100 modal-img" alt={`Screenshot ${index + 1}`}/>
                  </div>
                ))}
              </div>

              {/* Carousel Controls */}
              <button className="carousel-control-prev" type="button" data-bs-target="#projectCarousel" data-bs-slide="prev">
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>

              <button className="carousel-control-next" type="button" data-bs-target="#projectCarousel" data-bs-slide="next">
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>

            {/* Project Details */}
            <h4 className="mt-3">{selectedProject.title}</h4>
            <p>{selectedProject.description}</p>

            <div>
              {selectedProject.tags.map((t) => (
                <span key={t} className="badge bg-secondary me-1">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
