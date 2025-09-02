function Student() {
  return (
    <main className="main student-page">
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
          <h1>Pharos University Student Area</h1>
          <nav className="breadcrumbs">
            <ol>
              <li><a href="/">Home</a></li>
              <li className="current">Pharos University Student Area</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Info Section */}
      <section className="student-info section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <h2>Information for PUA Students</h2>
          <p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdy3JeJ4EFVx9AJ6ZBLdCE17ENrJhQdIiosHJau7GHaisau9Q/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >
              Old system registration form
            </a>
          </p>
          <p>
            For students support: <br /> student.support@pua.edu.eg
          </p>
        </div>
      </section>

      {/* Summer Table */}
      <section className="summer-table section">
        <div className="container">
          <h2 style={{ textAlign: "center", color: "#00695c" }}>
            <span style={{ fontWeight: "bold" }}>Summer 2025</span>
          </h2>

          <table
            border="1"
            style={{ borderCollapse: "collapse", width: "100%", textAlign: "center" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#8BC48A", color: "white", fontWeight: "bold" }}>
                <th>Student Level</th>
                <th>Faculty</th>
                <th>من</th>
                <th>إلى</th>
                <th>اليوم</th>
                <th>التاريخ</th>
              </tr>
            </thead>
            <tbody>
              {/* 👇 هنا تكتبي باقي <tr> بتاعت الجدول زي ما هي */}
            </tbody>
          </table>
        </div>
      </section>

      {/* PUA Systems */}
      <section className="pua-systems section">
        <div className="container text-center">
          <h3>PUA Systems</h3>
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="engagement-card">
                <i className="bi bi-book"></i>
                <h4>
                  <a href="https://blackboard.pua.edu.eg/" target="_blank" rel="noopener noreferrer">
                    BlackBoard
                  </a>
                </h4>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="engagement-card">
                <i className="bi bi-file-earmark-text"></i>
                <h4>
                  <a href="https://portal.pua.edu.eg/SelfService/Home.aspx" target="_blank" rel="noopener noreferrer">
                    Power Campus
                  </a>
                </h4>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="engagement-card">
                <i className="bi bi-people-fill"></i>
                <h4>
                  <a href="http://students.pua.edu.eg/students/login.html#/login" target="_blank" rel="noopener noreferrer">
                    Student Affairs
                  </a>
                </h4>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="engagement-card">
                <i className="bi bi-briefcase"></i>
                <h4>
                  <a href="https://complaints.pua.edu.eg/Account/Login?ReturnUrl=%2F" target="_blank" rel="noopener noreferrer">
                    Complaints
                  </a>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="notice section">
        <div className="container text-center">
          <h3>تنبيه هام للطلاب المستجدين للعام الجامعى</h3>
          <p>
            كل عام وحضراتكم بخير بمناسبة بداية العام الدراسى الجديد <br />
            أبنائنا الطلاب يرجى العلم بأن جامعة فاروس تتيح منصة Blackboard كوسيلة تعليمية
          </p>
        </div>
      </section>
    </main>
  );
}

export default Student;
