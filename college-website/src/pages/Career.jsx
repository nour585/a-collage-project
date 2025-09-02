import { useState } from "react";

function Career() {
  const [activeSection, setActiveSection] = useState("container1");

  return (
    <main className="main career-page">
      {/* Page Title */}
      <div
        className="page-title dark-background"
        style={{ backgroundImage: "url(/assets/img/career/breadcrumb.png)" }}
      >
        <div className="container position-relative">
          <h1>Job Vacancies</h1>
          <nav className="breadcrumbs">
            <ol>
              <li><a href="/">Home</a></li>
              <li className="current">Job Vacancies</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Side Buttons */}
      <div className="side-buttons">
        <a href="https://example.com/graduation" target="_blank">
          <i className="fa-solid fa-graduation-cap"></i>
          <span>Alumni Application</span>
        </a>
        <a href="https://example.com/form" target="_blank">
          <i className="fa-regular fa-clipboard"></i>
          <span>Student Survey</span>
        </a>
        <a href="https://example.com/handshake" target="_blank">
          <i className="fa-solid fa-handshake"></i>
          <span>Graduate</span>
        </a>
      </div>

      {/* Job Vacancies Section */}
      <section id="career" className="career section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="btn-container">
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={() => setActiveSection("container1")}
            >
              Academic Jobs
            </button>
            <button
              type="button"
              className="btn btn-outline-success"
              onClick={() => setActiveSection("container2")}
            >
              Administrative Jobs
            </button>
          </div>

          {/* Academic Jobs */}
          {activeSection === "container1" && (
            <div className="content">
              <img src="/assets/img/career/1.png" alt="Academic Jobs" />
              <h2>
                PUA aims to appoint highly qualified full-time academic staff
                members who meet the following requirements:
              </h2>
              <h3>Academic Rank:</h3>
              <ul>
                <li>
                  Professors, Associate Professors, and Lecturers with PhD,
                  publications, and research experience.
                </li>
                <li>Assisting Staff: MSc or PhD in specialization.</li>
              </ul>
              <h3>Professional Skills:</h3>
              <ul>
                <li>Excellent English (spoken/written)</li>
                <li>Competence in teaching & research</li>
                <li>Computer skills (ICDL preferred)</li>
                <li>Teamwork & multicultural experience</li>
              </ul>
              <p>
                To apply online, send forms to:
                <a href="mailto:hr.acad@pua.edu.eg">hr.acad@pua.edu.eg</a>
              </p>
            </div>
          )}

          {/* Administrative Jobs */}
          {activeSection === "container2" && (
            <div className="content">
              <img src="/assets/img/career/2.png" alt="Administrative Jobs" />
              <p>
                To apply for administrative vacancies, send your CV to:
                <a href="mailto:hr.administrative@pua.edu.eg">
                  hr.administrative@pua.edu.eg
                </a>
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Career;
