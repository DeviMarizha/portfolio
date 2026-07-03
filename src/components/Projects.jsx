import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        <div className="project-card">
          <h3>🚚 Logistics Management System</h3>

          <p>
            Developed a full-stack logistics management application
            using React, Spring Boot, and MySQL.
          </p>

          <p><strong>Tech Stack:</strong> React, Spring Boot, MySQL</p>

          <button>View Project</button>
        </div>

        <div className="project-card">
          <h3>⚖️ Legal NER using Legal-BERT</h3>

          <p>
            Built an AI-powered Named Entity Recognition system
            for legal documents using Legal-BERT.
          </p>

          <p><strong>Tech Stack:</strong> Python, FastAPI, Streamlit</p>

          <button>View Project</button>
        </div>

        <div className="project-card">
          <h3>🎉 Event Organizing Website</h3>

          <p>
            Designed and developed a responsive event management
            website using HTML, CSS and JavaScript.
          </p>

          <p><strong>Tech Stack:</strong> HTML, CSS, JavaScript</p>

          <button>View Project</button>
        </div>

      </div>

    </section>
  );
}

export default Projects;