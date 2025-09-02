function Staff() {
  return (
    <main className="main staff-page">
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

      {/* Page Title */}
      <div
        className="page-title dark-background"
        style={{ backgroundImage: "url(/assets/img/photo1.jpg)" }}
      >
        <div className="container position-relative">
          <h1>Pharos University Staff Area</h1>
          <nav className="breadcrumbs">
            <ol>
              <li><a href="/">Home</a></li>
              <li className="current">Pharos University Staff Area</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Systems Section */}
      <section className="systems-section">
        <div className="system-card">
          <i className="fas fa-chalkboard fa-3x icon"></i>
          <h3>Blackboard</h3>
          <p>How to record online sessions on Blackboard</p>
        </div>

        <div className="system-card">
          <i className="fas fa-graduation-cap fa-3x icon"></i>
          <h3>Power Campus</h3>
          <p>To request a new account</p>
          <p>Registration Guide</p>
        </div>

        <div className="system-card">
          <i className="fas fa-book-open fa-3x icon"></i>
          <h3>Academic Workload</h3>
          <p>Staff Guide</p>
        </div>

        <div className="system-card">
          <i className="fas fa-ticket-alt fa-3x icon"></i>
          <h3>Ticketing Management System</h3>
        </div>

        <div className="system-card">
          <i className="fas fa-graduation-cap fa-3x icon"></i>
          <h3>PG Research System</h3>
        </div>

        <div className="system-card">
          <i className="fas fa-poll fa-3x icon"></i>
          <h3>IT Survey</h3>
        </div>
      </section>
    </main>
  );
}

export default Staff;
