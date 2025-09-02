// src/pages/Library.jsx

function Library() {
  return (
    <main className="main library-page">
      <section className="library-hero">
        <h1>Library</h1>
        <p>Welcome to our University Library — your gateway to knowledge and resources.</p>
      </section>

      <section className="library-content">
        <div className="library-section">
          <h2>Digital Resources</h2>
          <p>Access thousands of e-books, journals, and databases anytime, anywhere.</p>
          <img src="/assets/library-digital.jpg" alt="Digital Library" />
        </div>

        <div className="library-section">
          <h2>Study Spaces</h2>
          <p>Quiet zones, group study rooms, and computer labs for all your study needs.</p>
          <img src="/assets/library-study.jpg" alt="Study Spaces" />
        </div>

        <div className="library-section">
          <h2>Library Services</h2>
          <p>Borrowing, referencing, and research assistance provided by our staff.</p>
          <img src="/assets/library-services.jpg" alt="Library Services" />
        </div>
      </section>

      <section className="library-contact">
        <h2>Contact the Library</h2>
        <p>Email: library@university.edu</p>
        <p>Phone: +20 123 456 789</p>
      </section>
    </main>
  );
}

export default Library;
